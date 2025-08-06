const projects = require('./src/data/projects.json')

module.exports = {
  site: {
    title: 'NanoGen',
    description: 'Micro Static Site Generator in Node.js',
    author: 'Your Name',
    url: 'https://yourdomain.com',
    projects,
  },
  // Global functions available in templates
  formatDate: (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
}