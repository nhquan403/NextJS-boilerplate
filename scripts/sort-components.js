const fs = require('fs');
const path = require('path');

// Get all components in alphabetical order
function getComponentsAlphabetically() {
    const uiDir = 'src/components/ui';
    const components = [];

    if (fs.existsSync(uiDir)) {
        const dirs = fs.readdirSync(uiDir);
        dirs.forEach((dir) => {
            const storyFile = path.join(uiDir, dir, `${dir}.stories.tsx`);
            if (fs.existsSync(storyFile)) {
                components.push(dir);
            }
        });
    }

    return components.sort();
}

// Display components
function displayComponents() {
    const components = getComponentsAlphabetically();

    console.log('📋 UI Components in Alphabetical Order:');
    console.log('=====================================');

    components.forEach((comp, index) => {
        console.log(`${(index + 1).toString().padStart(2, '0')}. ${comp}`);
    });

    console.log(`\n📊 Total: ${components.length} components`);

    // Create markdown list
    const markdown = `# UI Components - Alphabetical Order

Total Components: ${components.length}

${components.map((comp, index) => `${(index + 1).toString().padStart(2, '0')}. **${comp}**`).join('\n')}

Generated on: ${new Date().toISOString()}
`;

    fs.writeFileSync('COMPONENTS_ALPHABETICAL.md', markdown);
    console.log('\n✅ List saved to COMPONENTS_ALPHABETICAL.md');
}

displayComponents();
