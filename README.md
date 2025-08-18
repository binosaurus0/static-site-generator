## Key Features

**Core Generator (build.js):**
- 🏗️ Generates HTML from EJS templates, Markdown, and HTML files
- 🎨 Support for multiple layouts (default, minimal, etc.)
- 🧩 Reusable partials for headers, navigation, footers
- 📄 Front matter support for page metadata
- 📊 JSON data integration for dynamic content
- 🎯 Asset copying (CSS, JS, images)
- 🌈 Colorized console output for better developer experience
- ⚡ Promise-based architecture for better performance

**Project Structure:**
- Clean separation of source and output
- Organized folders for layouts, partials, pages, and data
- Flexible configuration system

**Development Workflow:**
- `npm run build` - Generate the static site
- `npm run serve` - Serve the site locally
- `npm run watch` - Auto-rebuild on file changes

## How It Works

1. **Template Processing**: The generator finds all `.md`, `.ejs`, and `.html` files in `src/pages/`
2. **Front Matter Extraction**: Extracts metadata from the top of files (title, layout, etc.)
3. **Content Compilation**: 
   - Markdown files are converted to HTML
   - EJS files are rendered with template data
   - HTML files are used as-is
4. **Layout Rendering**: Page content is inserted into the specified layout
5. **File Output**: Final HTML is saved to the `public/` directory

## Advanced Features

- **Multiple Layouts**: Pages can specify different layouts via front matter
- **Global Data**: Site configuration and JSON data available in all templates
- **Helper Functions**: Custom functions like `formatDate()` available globally
- **Error Handling**: Comprehensive error reporting with colored output
- **Asset Pipeline**: Automatic copying of CSS, JS, and image files
