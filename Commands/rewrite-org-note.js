#!/usr/bin/env node

/**
 * Helper script to rewrite organization notes by finding related source files
 * and preparing context for narrative improvement
 * 
 * Usage: node Resources/Commands/rewrite-org-note.js <org-file-path>
 * Example: node Resources/Commands/rewrite-org-note.js "3 🌼 Flowers/Organizations/Salmon Nation.md"
 */

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..', '..');
const ORG_DIR = path.join(PROJECT_ROOT, '3 🌼 Flowers/Organizations');
const SOURCES_DIR = path.join(PROJECT_ROOT, '6 🍂 Compost/Bioregional Sources');

function resolveOrgPath(inputPath) {
  if (path.isAbsolute(inputPath)) {
    return inputPath;
  }

  const asProvided = path.join(PROJECT_ROOT, inputPath);
  if (fs.existsSync(asProvided)) {
    return asProvided;
  }

  const inOrgDir = path.join(ORG_DIR, inputPath);
  if (fs.existsSync(inOrgDir)) {
    return inOrgDir;
  }

  return asProvided;
}

function extractFrontmatter(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)/);
  if (!frontmatterMatch) return { frontmatter: {}, body: content };
  
  const frontmatterText = frontmatterMatch[1];
  const body = frontmatterMatch[2];
  const frontmatter = {};
  
  frontmatterText.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();
      
      // Handle multi-line values (arrays, etc.)
      if (value.startsWith('[')) {
        // Simple array handling
        value = value.replace(/^\[|\]$/g, '');
        frontmatter[key] = value.split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
      } else if (value.startsWith('"') || value.startsWith("'")) {
        frontmatter[key] = value.replace(/^["']|["']$/g, '');
      } else {
        frontmatter[key] = value;
      }
    }
  });
  
  return { frontmatter, body };
}

function findRelatedSources(orgName, orgId) {
  const sourcesPath = SOURCES_DIR;
  if (!fs.existsSync(sourcesPath)) {
    console.error(`Sources directory not found: ${sourcesPath}`);
    return [];
  }
  
  const sourceFiles = fs.readdirSync(sourcesPath);
  const relatedSources = [];
  
  // Normalize org name for matching (remove common variations)
  const normalizedOrgName = orgName
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .trim();
  
  sourceFiles.forEach(file => {
    const filePath = path.join(sourcesPath, file);
    const relativePath = path.relative(PROJECT_ROOT, filePath);
    const fileName = path.basename(file, '.md').toLowerCase();
    
    // Check if filename contains org name or id
    const fileNameMatches = normalizedOrgName.split(' ').some(word => 
      word.length > 3 && fileName.includes(word.toLowerCase())
    ) || fileName.includes(orgId.toLowerCase());
    
    if (fileNameMatches) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const { frontmatter } = extractFrontmatter(content);
      
      relatedSources.push({
        filename: file,
        path: filePath,
        relativePath,
        link: frontmatter.Link || null,
        publishedDate: frontmatter['Published Date'] || null,
        description: frontmatter.Description || null
      });
    }
  });
  
  return relatedSources;
}

function extractReferences(body) {
  const referencePattern = /\[\[([^\]]+)\]\]/g;
  const references = [];
  let match;
  
  while ((match = referencePattern.exec(body)) !== null) {
    references.push(match[1]);
  }
  
  return [...new Set(references)]; // Remove duplicates
}

function generateSourceContext(sources) {
  if (sources.length === 0) return 'No related source files found.';
  
  let context = `Found ${sources.length} related source file(s):\n\n`;
  
  sources.forEach((source, index) => {
    context += `${index + 1}. **${source.filename}**\n`;
    context += `   - Path: ${source.relativePath}\n`;
    if (source.link) {
      context += `   - Link: ${source.link}\n`;
    }
    if (source.publishedDate) {
      context += `   - Published: ${source.publishedDate}\n`;
    }
    if (source.description) {
      context += `   - Description: ${source.description}\n`;
    }
    context += '\n';
  });
  
  return context;
}

function main() {
  const orgFilePath = process.argv[2];
  
  if (!orgFilePath) {
    console.error('Usage: node Resources/Commands/rewrite-org-note.js <org-file-path>');
    console.error('Example: node Resources/Commands/rewrite-org-note.js "3 🌼 Flowers/Organizations/Salmon Nation.md"');
    process.exit(1);
  }
  
  const fullPath = resolveOrgPath(orgFilePath);
  const relativeOrgPath = path.relative(PROJECT_ROOT, fullPath);
  
  if (!fs.existsSync(fullPath)) {
    console.error(`File not found: ${fullPath}`);
    process.exit(1);
  }
  
  console.log(`\n📄 Processing: ${relativeOrgPath}\n`);
  
  // Read organization file
  const orgContent = fs.readFileSync(fullPath, 'utf-8');
  const { frontmatter, body } = extractFrontmatter(orgContent);
  
  const orgName = frontmatter.Description?.split(' ').slice(0, 3).join(' ') || 
                  path.basename(fullPath, '.md');
  const orgId = frontmatter.id || path.basename(fullPath, '.md');
  
  console.log(`Organization: ${orgName} (ID: ${orgId})\n`);
  
  // Find related sources
  console.log('🔍 Searching for related source files...\n');
  const sources = findRelatedSources(orgName, orgId);
  
  // Extract references
  const references = extractReferences(body);
  
  // Generate report
  console.log('='.repeat(60));
  console.log('SOURCE FILES ANALYSIS');
  console.log('='.repeat(60));
  console.log(generateSourceContext(sources));
  
  if (references.length > 0) {
    console.log('\n📚 Found references in document:');
    references.forEach(ref => console.log(`   - [[${ref}]]`));
  }
  
  // Generate link mapping
  const linkMap = {};
  sources.forEach(source => {
    const baseName = path.basename(source.filename, '.md');
    if (source.link) {
      linkMap[baseName] = source.link;
    }
  });
  
  if (Object.keys(linkMap).length > 0) {
    console.log('\n🔗 Available links for reference conversion:');
    Object.entries(linkMap).forEach(([name, link]) => {
      console.log(`   ${name} → ${link}`);
    });
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('NEXT STEPS');
  console.log('='.repeat(60));
  console.log(`
1. Review the source files listed above
2. Ask the AI assistant to rewrite the note using these sources
3. Provide context about:
   - Current narrative flow issues
   - What factual content should be added
   - Organizational hierarchy/relationships to clarify
4. The assistant will:
   - Improve narrative flow and organization
   - Add factual content from sources
   - Convert [[references]] to markdown links
   - Maintain the case study style and tone
`);
  
  // Save context to a temp file for easy reference
  const contextFile = path.join(PROJECT_ROOT, '.rewrite-context.json');
  fs.writeFileSync(contextFile, JSON.stringify({
    orgFile: relativeOrgPath,
    orgFileAbsolute: fullPath,
    orgName,
    orgId,
    sources: sources.map(s => ({
      filename: s.filename,
      link: s.link,
      path: s.relativePath,
      absolutePath: s.path
    })),
    references,
    linkMap
  }, null, 2));
  
  const relativeContextPath = path.relative(PROJECT_ROOT, contextFile);

  console.log(`\n💾 Context saved to: ${relativeContextPath}`);
  console.log('   (You can review this file or delete it after rewriting)\n');
}

if (require.main === module) {
  main();
}

module.exports = { findRelatedSources, extractReferences, extractFrontmatter };

