# Organization Note Workflow

This workflow helps you create new organization notes from source files, or improve existing organization notes by finding related source files and preparing context for rewriting.

## Two Commands

### `create-org` - Create New Organization Files
Creates a new organization file from a source file when no organization file exists yet.

### `rewrite-org` - Improve Existing Organization Files
Finds related source files and prepares context for rewriting existing organization notes.

## Quick Start

### Creating New Organization Files

**Using the custom command** (recommended):
```bash
create-org "6 🍂 Compost/Bioregional Sources/[Source File].md"
# Or shorter if in Bioregional Sources folder:
create-org "[Source File].md"
```

**Direct script call**:
```bash
node Resources/Commands/create-org-note.js "6 🍂 Compost/Bioregional Sources/[Source File].md"
```

### Rewriting Existing Organization Files

**Option 1: Using the custom command** (recommended)
```bash
rewrite-org "3 🌼 Flowers/Organizations/[Organization Name].md"
# Or shorter if in Organizations folder:
rewrite-org "[Organization Name].md"
```

**Option 2: Direct script call**
```bash
node Resources/Commands/rewrite-org-note.js "3 🌼 Flowers/Organizations/[Organization Name].md"
```

### Setting Up the Custom Commands

Run this once to set up both `create-org` and `rewrite-org` aliases:
```bash
cd /Users/andreafarias/Documents/Diome
source Resources/Commands/setup-rewrite-command.sh
source ~/.zshrc
```

Or manually add to your `~/.zshrc`:
```bash
alias create-org='/Users/andreafarias/Documents/Diome/Resources/Commands/create-org'
alias rewrite-org='/Users/andreafarias/Documents/Diome/Resources/Commands/rewrite-org'
```

## Workflow: Creating New Organization Files

### Step 1: Run the create-org script

The script will:
- Extract the organization name from the source file (from frontmatter "Related Organizations" field or filename)
- Check if an organization file already exists (warns if it does)
- Create a new organization file with basic structure
- Generate a context file (`.create-org-context.json`)

**Example:**
```bash
create-org "6 🍂 Compost/Bioregional Sources/Acción Serrana - BioFi Field Building Call.md"
```

### Step 2: Review the output

The script shows:
- Created organization file path
- Organization name and ID
- Source file used
- Next steps with AI prompt template

### Step 3: Request AI to complete the note

Use the prompt template provided by the script, or this format:

```
I've created a new organization file for [Organization Name] from a source file.

Please:
1. Read the source file at: [source file path]
2. Read the organization file at: [org file path]
3. Complete the organization note with:
   - Narrative storytelling style (warm, engaging, not academic)
   - Incorporate human elements from source: personal stories, first-person perspectives, human moments woven into narrative
   - Use direct quotes sparingly—maximum 3, only when they're really powerful or essential to the story
   - Better narrative flow and organization (Background → Origin → Programs → Current Status)
   - Extract factual content from the source
   - Fill in frontmatter fields (place, location, Bioregional Context, Initiatives, Patterns)
   - Only use human elements that actually exist in the source file—don't make anything up
```

### Step 4: Review and iterate

- Check the completed note for narrative warmth and human elements
- Request adjustments if needed—the tone should feel like a story, not an academic paper
- The AI will maintain factual accuracy while incorporating storytelling and human voices

## Complete Example: Creating New Organization File

```bash
# Step 1: Run script
create-org "6 🍂 Compost/Bioregional Sources/New Organization - BioFi Field Building Call.md"

# Output shows:
# ✅ Created organization file: 3 🌼 Flowers/Organizations/New Organization.md
# 📋 Organization: New Organization
#    ID: new-organization
#    Source: 6 🍂 Compost/Bioregional Sources/New Organization - BioFi Field Building Call.md

# Step 2: In AI chat session, provide this prompt:
```

I've created a new organization file for New Organization from a source file.

Please:
1. Read the source file at: "6 🍂 Compost/Bioregional Sources/New Organization - BioFi Field Building Call.md"
2. Read the organization file at: "3 🌼 Flowers/Organizations/New Organization.md"
3. Complete the organization note with:
   - Narrative storytelling style (warm, engaging, not academic)
   - Incorporate human elements from source: personal stories, first-person perspectives, human moments woven into narrative
   - Use direct quotes sparingly—maximum 3, only when they're really powerful or essential to the story
   - Better narrative flow and organization (Background → Origin → Programs → Current Status)
   - Extract factual content from the source
   - Fill in frontmatter fields (place, location, Bioregional Context, Initiatives, Patterns)
   - Only use human elements that actually exist in the source file—don't make anything up

## Workflow: Rewriting Existing Organization Files

### Step 1: Run the helper script

The script will:
- Find all related source files in `6 🍂 Compost/Bioregional Sources`
- Extract links from frontmatter
- Identify references in the document
- Generate a context file (`.rewrite-context.json`)

**Example:**
```bash
node Resources/Commands/rewrite-org-note.js "3 🌼 Flowers/Organizations/Acción Serrana.md"
```

### Step 2: Review the output

The script shows:
- Which source files were found
- Available links for reference conversion
- Current references in the document

**Copy the source files list from the output** - you'll need this for the AI prompt.

### Step 3: Request AI rewrite (in new session)

Since each AI session is independent, provide the context from the script output. Use this prompt template:

```
I want to rewrite the organization note for [Organization Name].

I've run the helper script and it found these source files in the Bioregional Sources folder:
- [Source File 1.md]
- [Source File 2.md]
- [Source File 3.md]

Please:
1. Read the current organization note at: [path to org file]
2. Read the related source files I listed above
3. Rewrite the note with:
   - Narrative storytelling style (warm, engaging, not academic)
   - Incorporate human elements from sources: personal stories, first-person perspectives, human moments woven into narrative
   - Use direct quotes sparingly—maximum 3 per file, only when they're really powerful or essential to the story
   - Better narrative flow and organization (Background → Origin → Programs → Current Status)
   - Additional factual content from the sources
   - All [[references]] converted to markdown links using URLs from source file frontmatter
   - Only use human elements that actually exist in the source files—don't make anything up
```

**Or reference the context file:**

```
I want to rewrite the organization note. I ran the script and it created a `.rewrite-context.json` file. 

Please:
1. Read `.rewrite-context.json` to see which source files were found
2. Read the current organization note
3. Read the related source files
4. Rewrite with narrative storytelling style, incorporating human elements (personal stories, human moments) from sources woven into narrative. Use direct quotes sparingly (max 3 per file, only when really powerful). Include better flow, factual content, and converted references
```

### Step 4: Review and iterate

- Check the rewritten note for narrative warmth and human elements
- Request adjustments if needed—the tone should feel like a story, not an academic paper
- The AI will maintain factual accuracy while incorporating storytelling and human voices

## Complete Example

```bash
# Step 1: Run script
node Resources/Commands/rewrite-org-note.js "3 🌼 Flowers/Organizations/Acción Serrana.md"

# Output shows:
# Found 2 related source file(s):
# 1. Acción Serrana - BioFi Field Building Call.md
# 2. Acción Serrana - BioFi Cultivator Presentations - Day 2.md

# Step 2: In new AI chat session, provide this prompt:
```

```
I want to rewrite the organization note for Acción Serrana.

I've run the helper script and it found these source files:
- Acción Serrana - BioFi Field Building Call.md
- Acción Serrana - BioFi Cultivator Presentations - Day 2.md

Please read the current note at "3 🌼 Flowers/Organizations/Acción Serrana.md" and the source files, then rewrite with narrative storytelling style (warm, engaging, not academic). Incorporate human elements from sources—personal stories, first-person perspectives woven into narrative. Use direct quotes sparingly (max 3 per file, only when really powerful). Include better narrative flow, factual content from sources, and convert all [[references]] to markdown links using URLs from source file frontmatter. Only use human elements that actually exist in the source files.
```

## Tips

- **For new AI sessions**: Copy the source files list from the script output and paste it in your prompt
- The script saves `.rewrite-context.json` - you can reference this file or just list the source files manually
- Source files are matched by organization name/keywords in filename
- You can delete `.rewrite-context.json` after rewriting is complete
- If a source file isn't found, check the filename spelling or add it manually to your prompt

## What the AI Will Do

The AI assistant will:
1. Read the current organization note
2. Read all the source files you specify, looking especially for:
   - Personal stories and anecdotes (not just quotes)
   - First-person perspectives
   - Human moments that illustrate the work
   - Direct quotes (but use these sparingly—max 3 per file, only the best ones)
3. Rewrite with:
   - **Narrative storytelling style**: Warm, engaging, accessible—like telling a story, not writing an academic paper
   - **Human elements woven throughout**: Incorporate personal stories and human experiences from sources to bring the work to life, weaving them into narrative rather than relying on constant quotations
   - **Quotes used sparingly**: Maximum 3 per file, only when they're really powerful or essential—like origin stories or key insights that can't be paraphrased
   - **Improved narrative flow**: Background → Origin → Programs → Current Status (but tell it as a story, not just reorganize)
   - **Additional factual details**: From sources, woven naturally into the narrative
   - **Better organization**: Connections between sections that flow like a story
   - **All references converted**: To clickable markdown links using URLs from source file frontmatter
   - **Authenticity**: Only use human elements that actually exist in source files—never make anything up

## Narrative Style Guidelines

The rewritten notes should feel like **stories** rather than academic case studies. Here's what that means:

### Tone & Voice
- **Warm and accessible**: Write as if talking to a curious friend, not presenting to academics
- **Show, don't just tell**: Use concrete examples, moments, and details
- **Human-centered**: Put people and their experiences at the heart of the narrative

### Incorporating Human Elements

The key is to weave human elements into the narrative rather than relying primarily on quotations. Use quotes sparingly—maximum 3 per file, only when they're really powerful.

**Best practice example** (from Family Land Biodiversity Index):
- Tell the story in narrative form: "The project began when John, a fourth-generation dairy farmer, received beehives from his father when the farm was transferred to him. He found himself spraying pesticides on fields while trying to keep bees, realizing something was wrong."
- Use ONE powerful quote when it captures the moment: "When my father transferred the farm to me, he also gave me his beehives. At first, I kept them as a side project, but something didn't sit right. I was spraying pesticides on my fields and then watching my bees struggle. I knew something had to change."
- Continue the narrative: "Inspired by the Netherlands project where farmers delayed mowing to protect nesting birds..."

**When source files contain:**
- **Personal stories**: Tell them in narrative form, weaving in human moments
  - Example: A farmer's journey from conventional to organic farming, told through specific moments and decisions—"As you get older, you realize that there's a bit more to life. This doesn't mean that you're not working for money because you have to make a living, but you realize then that there's a lot more value to other aspects of your farming life."

- **Anecdotes and moments**: Describe specific scenes that illustrate the work
  - Example: Two dancers performed in the salt marsh wearing beautiful costumes, getting into muddy water to create a film that helps people fall in love with salt marshes without visiting them.

- **Direct quotes**: Use sparingly (max 3 per file), only when they're really powerful or essential
  - Choose quotes that capture key insights, origin moments, or perspectives that can't be paraphrased effectively
  - Don't quote everything—most human elements should be woven into narrative

- **First-person perspectives**: Incorporate "we" and "I" perspectives naturally into the narrative without over-quoting

### What Makes It Narrative vs. Academic

**Academic style** (avoid):
- "The organization implements a results-based payment system..."
- "Participants developed management plans focused on biodiversity improvements..."
- "The initiative engages stakeholders through participatory processes..."

**Narrative style** (prefer):
- "When John received beehives from his father, he found himself spraying pesticides while trying to keep bees alive. Something had to change." (Then include ONE powerful quote if it adds depth: "I was spraying pesticides on my fields and then watching my bees struggle. I knew something had to change.")
- "Forty-three farmers came together, each developing plans for their land—delaying mowing to protect nesting birds, introducing agroforestry, restoring wetlands." (No quote needed—the narrative tells the story)
- "Through monthly calls and field trips, the community started seeing their watershed differently—not as separate problems, but as interconnected living systems." (The story speaks for itself)

### Structure

Even with narrative style, maintain clear structure:
1. **Background**: Set the scene—where, when, what challenge or opportunity
2. **Origin**: How it started—the story of beginning (use human elements here!)
3. **Approach/Philosophy**: The "why" behind the work, told through values and beliefs
4. **Programs**: Each initiative as a story within the story
5. **Current Status**: Where things stand now, looking forward

The key is making each section feel like part of a larger story, using human voices and experiences to bring facts to life.
