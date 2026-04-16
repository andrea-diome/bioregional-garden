#!/usr/bin/env node

/**
 * Helper script to create organization notes from source files
 * 
 * Usage: node Resources/Commands/create-org-note.js <source-file-path>
 * Example: node Resources/Commands/create-org-note.js "6 🍂 Compost/Bioregional Sources/Acción Serrana - BioFi Field Building Call.md"
 */

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..', '..');
const ORG_DIR = path.join(PROJECT_ROOT, '3 🌼 Flowers/Organizations');
const SOURCES_DIR = path.join(PROJECT_ROOT, '6 🍂 Compost/Bioregional Sources');

function resolveSourcePath(inputPath) {
  if (path.isAbsolute(inputPath)) {
    return inputPath;
  }

  const asProvided = path.join(PROJECT_ROOT, inputPath);
  if (fs.existsSync(asProvided)) {
    return asProvided;
  }

  const inSourcesDir = path.join(SOURCES_DIR, inputPath);
  if (fs.existsSync(inSourcesDir)) {
    return inSourcesDir;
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

function extractOrgNameFromFilename(filename) {
  // Try to extract organization name from filename
  // Examples: "Acción Serrana - BioFi Field Building Call.md" -> "Acción Serrana"
  //           "Spruce Root - Strengthening Southeast Alaska.md" -> "Spruce Root"
  
  const baseName = path.basename(filename, '.md');
  
  // Look for common separators
  const separators = [' - ', ' – ', ' — ', ' - ', ' – '];
  for (const sep of separators) {
    if (baseName.includes(sep)) {
      return baseName.split(sep)[0].trim();
    }
  }
  
  // If no separator, try to find organization name patterns
  // This is a fallback - might not work perfectly
  return baseName;
}

function extractOrgNameFromFrontmatter(frontmatter) {
  // Check Related Organizations field
  if (frontmatter['Related Organizations']) {
    const related = frontmatter['Related Organizations'];
    // Handle array or string
    if (Array.isArray(related) && related.length > 0) {
      // Remove [[ ]] brackets if present
      return related[0].replace(/\[\[|\]\]/g, '').trim();
    } else if (typeof related === 'string') {
      return related.replace(/\[\[|\]\]/g, '').replace(/^["']|["']$/g, '').trim();
    }
  }
  return null;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special chars
    .replace(/\s+/g, '-')      // Replace spaces with hyphens
    .replace(/-+/g, '-')       // Replace multiple hyphens with single
    .trim();
}

function createOrgFile(orgName, sourceFile, sourceFrontmatter, sourceBody) {
  const orgId = slugify(orgName);
  const orgFilePath = path.join(ORG_DIR, `${orgName}.md`);
  const orgFileRelativePath = path.relative(PROJECT_ROOT, orgFilePath);
  
  // Check if file already exists
  if (fs.existsSync(orgFilePath)) {
    console.error(`\n⚠️  Organization file already exists: ${orgFilePath}`);
    console.error('   Use rewrite-org command to update existing files.\n');
    process.exit(1);
  }
  
  // Extract basic info from source
  const website = sourceFrontmatter.Link || '';
  const description = sourceFrontmatter.Description || '';
  const publishedDate = sourceFrontmatter['Published Date'] || '';
  
  // Create basic frontmatter structure
  const frontmatter = {
    id: orgId,
    Category: 'Bioregional Organizer',
    Website: website,
    Description: description || `${orgName} works in bioregional organizing and regeneration.`,
    place: '', // Will need to be filled in
    location: [],
    'Bioregional Context': '',
    Initiatives: [],
    Patterns: [],
    Links: website ? [website] : []
  };
  
  // Convert frontmatter to YAML format
  let frontmatterYaml = '---\n';
  frontmatterYaml += `id: ${frontmatter.id}\n`;
  frontmatterYaml += `Category: ${frontmatter.Category}\n`;
  if (frontmatter.Website) frontmatterYaml += `Website: ${frontmatter.Website}\n`;
  frontmatterYaml += `Description: ${frontmatter.Description}\n`;
  frontmatterYaml += `place: ${frontmatter.place}\n`;
  frontmatterYaml += `location: []\n`;
  frontmatterYaml += `Bioregional Context: ${frontmatter['Bioregional Context']}\n`;
  frontmatterYaml += `Initiatives: []\n`;
  frontmatterYaml += `Patterns: []\n`;
  if (frontmatter.Links.length > 0) {
    frontmatterYaml += `Links:\n`;
    frontmatter.Links.forEach(link => {
      frontmatterYaml += `  - ${link}\n`;
    });
  }
  frontmatterYaml += '---\n\n';
  
  // Create basic content structure
  const content = `# ${orgName}\n\n## Background\n\n[Extract background information from the source file]\n\n## Origin\n\n[How the organization started]\n\n## Programs\n\n[Key programs and initiatives]\n\n## Current Status\n\n[Current state and future direction]\n`;
  
  const fullContent = frontmatterYaml + content;
  
  // Write the file
  fs.writeFileSync(orgFilePath, fullContent, 'utf-8');

  console.log(`\n✅ Created organization file: ${orgFileRelativePath}`);
  console.log(`\n📋 Organization: ${orgName}`);
  console.log(`   ID: ${orgId}`);
  console.log(`   Source: ${sourceFile}`);
  
  return {
    orgFilePath,
    orgFileRelativePath,
    orgName,
    orgId,
    sourceFile
  };
}

function main() {
  const sourceFilePath = process.argv[2];
  
  if (!sourceFilePath) {
    console.error('Usage: node Resources/Commands/create-org-note.js <source-file-path>');
    console.error('Example: node Resources/Commands/create-org-note.js "6 🍂 Compost/Bioregional Sources/Acción Serrana - BioFi Field Building Call.md"');
    process.exit(1);
  }
  
  const fullSourcePath = resolveSourcePath(sourceFilePath);
  
  if (!fs.existsSync(fullSourcePath)) {
    console.error(`\n❌ Source file not found: ${fullSourcePath}`);
    process.exit(1);
  }
  
  console.log(`\n📄 Processing source file: ${sourceFilePath}\n`);
  
  // Read source file
  const sourceContent = fs.readFileSync(fullSourcePath, 'utf-8');
  const { frontmatter, body } = extractFrontmatter(sourceContent);
  
  // Extract organization name
  let orgName = extractOrgNameFromFrontmatter(frontmatter);
  
  if (!orgName) {
    // Fallback to filename
    orgName = extractOrgNameFromFilename(path.basename(fullSourcePath));
    console.log(`⚠️  No "Related Organizations" found in frontmatter, using filename: ${orgName}`);
  }
  
  if (!orgName || orgName.length === 0) {
    console.error('\n❌ Could not determine organization name from source file.');
    console.error('   Please ensure the source file has a "Related Organizations" field in frontmatter,');
    console.error('   or that the filename starts with the organization name.');
    process.exit(1);
  }
  
  console.log(`\n🏢 Organization: ${orgName}\n`);
  
  // Create organization file
  const displaySourcePath = path.relative(PROJECT_ROOT, fullSourcePath);
  const result = createOrgFile(orgName, displaySourcePath, frontmatter, body);
  
  // Save context file
  const contextFile = path.join(PROJECT_ROOT, '.create-org-context.json');
  fs.writeFileSync(contextFile, JSON.stringify({
    orgFile: result.orgFileRelativePath,
    orgFileAbsolute: result.orgFilePath,
    orgName: result.orgName,
    orgId: result.orgId,
    sourceFile: path.relative(PROJECT_ROOT, fullSourcePath),
    sourceFileAbsolute: fullSourcePath,
    sourceFrontmatter: frontmatter,
    sourceLink: frontmatter.Link || null,
    sourcePublishedDate: frontmatter['Published Date'] || null
  }, null, 2));
  
  console.log('\n' + '='.repeat(60));
  console.log('NEXT STEPS');
  console.log('='.repeat(60));
  console.log(`
1. Review the created organization file at: ${result.orgFileRelativePath}
2. Ask the AI assistant to complete the note using the source file

Suggested prompt:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

I've created a new organization file for ${orgName} from a source file.

Please:
1. Read the source file at: ${result.sourceFile}
2. Read the organization file at: ${result.orgFileRelativePath}
3. Complete the organization note with:
   - Narrative storytelling style (warm, engaging, not academic)
   - Incorporate human elements from source: personal stories, first-person perspectives, human moments woven into narrative
   - Use direct quotes sparingly—maximum 3, only when they're really powerful or essential to the story
   - Better narrative flow and organization (Background → Origin → Programs → Current Status)
   - Extract factual content from the source
   - Fill in frontmatter fields (place, location, Bioregional Context, Initiatives, Patterns)
   - Only use human elements that actually exist in the source file—don't make anything up

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💾 Context saved to: ${path.relative(PROJECT_ROOT, contextFile)}
   (You can review this file or delete it after the note is complete)
`);
}

if (require.main === module) {
  main();
}

module.exports = { extractFrontmatter, extractOrgNameFromFilename, extractOrgNameFromFrontmatter, slugify };

