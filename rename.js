const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));

const replacements = [
  // Class wrappers
  { from: /bg-\[var\(--color-bg-primary\)\]/g, to: 'bg-background' },
  { from: /bg-\[var\(--color-bg-secondary\)\]/g, to: 'bg-surface' },
  { from: /text-\[var\(--color-text-primary\)\]/g, to: 'text-foreground' },
  { from: /text-\[var\(--color-text-secondary\)\]/g, to: 'text-foreground-secondary' },
  { from: /text-\[var\(--color-text-muted\)\]/g, to: 'text-muted' },
  { from: /text-\[var\(--color-accent\)\]/g, to: 'text-accent' },
  { from: /border-\[var\(--color-border\)\]/g, to: 'border-border' },
  { from: /border-\[var\(--color-border-hover\)\]/g, to: 'border-border-hover' },
  
  // Variables themselves
  { from: /var\(--color-bg-primary\)/g, to: 'var(--color-background)' },
  { from: /var\(--color-bg-secondary\)/g, to: 'var(--color-surface)' },
  { from: /var\(--color-text-primary\)/g, to: 'var(--color-foreground)' },
  { from: /var\(--color-text-secondary\)/g, to: 'var(--color-foreground-secondary)' },
  { from: /var\(--color-text-muted\)/g, to: 'var(--color-muted)' },
  { from: /var\(--color-secondary-accent\)/g, to: 'var(--color-accent-alt)' },
  { from: /var\(--color-secondary-accent-light\)/g, to: 'var(--color-accent-alt-light)' },
];

for (const file of files) {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  for (const {from, to} of replacements) {
    content = content.replace(from, to);
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${file}`);
}
