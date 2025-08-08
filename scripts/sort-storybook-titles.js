#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Function to sort Storybook titles alphabetically
function sortStorybookTitles() {
    console.log('🔍 Finding all Storybook files...');

    // Find all .stories.tsx files
    const storyFiles = [];
    const uiDir = 'src/components/ui';

    if (fs.existsSync(uiDir)) {
        const components = fs.readdirSync(uiDir);
        components.forEach((component) => {
            const storyFile = path.join(uiDir, component, `${component}.stories.tsx`);
            if (fs.existsSync(storyFile)) {
                storyFiles.push(storyFile);
            }
        });
    }

    console.log(`📁 Found ${storyFiles.length} Storybook files`);

    const components = [];

    // Read each file and extract component name and title
    storyFiles.forEach((filePath) => {
        const content = fs.readFileSync(filePath, 'utf8');
        const titleMatch = content.match(/title:\s*['"`]UI\/([^'"`]+)['"`]/);

        if (titleMatch) {
            const componentName = titleMatch[1];
            components.push({
                name: componentName,
                filePath: filePath,
                content: content,
            });
        }
    });

    // Sort components alphabetically
    components.sort((a, b) => a.name.localeCompare(b.name));

    console.log('\n📋 Components sorted alphabetically:');
    components.forEach((comp, index) => {
        console.log(`${(index + 1).toString().padStart(2, '0')}. ${comp.name}`);
    });

    // Create a summary file
    const summaryContent = `# Storybook Components - Alphabetical Order

Total Components: ${components.length}

## Components List

${components.map((comp, index) => `${(index + 1).toString().padStart(2, '0')}. **${comp.name}** - \`${comp.filePath}\``).join('\n')}

## Usage

This list shows all UI components in alphabetical order for easy reference.

Generated on: ${new Date().toISOString()}
`;

    fs.writeFileSync('STORYBOOK_COMPONENTS.md', summaryContent);
    console.log('\n✅ Summary saved to STORYBOOK_COMPONENTS.md');

    return components;
}

// Function to update titles with alphabetical numbering
function updateTitlesWithNumbering(components) {
    console.log('\n🔄 Updating titles with alphabetical numbering...');

    components.forEach((comp, index) => {
        const number = (index + 1).toString().padStart(2, '0');
        const newTitle = `UI/${number}-${comp.name}`;

        // Read file content
        let content = fs.readFileSync(comp.filePath, 'utf8');

        // Replace the title
        const titleRegex = /title:\s*['"`]UI\/[^'"`]+['"`]/;
        const newTitleLine = `title: '${newTitle}'`;

        if (titleRegex.test(content)) {
            content = content.replace(titleRegex, newTitleLine);
            fs.writeFileSync(comp.filePath, content);
            console.log(`✅ Updated ${comp.name} -> ${newTitle}`);
        }
    });

    console.log('\n🎉 All titles updated with alphabetical numbering!');
}

// Main execution
if (require.main === module) {
    try {
        const components = sortStorybookTitles();

        console.log('\n❓ Do you want to update titles with alphabetical numbering? (y/n)');
        process.stdin.once('data', (data) => {
            const answer = data.toString().trim().toLowerCase();

            if (answer === 'y' || answer === 'yes') {
                updateTitlesWithNumbering(components);
            } else {
                console.log('\n📝 Titles not updated. You can run the script again later.');
            }

            process.exit(0);
        });
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

module.exports = { sortStorybookTitles, updateTitlesWithNumbering };
