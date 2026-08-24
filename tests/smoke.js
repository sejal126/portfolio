const fs = require('fs')
const path = require('path')

function fail(msg){
  console.error('FAIL:', msg)
  process.exitCode = 1
}

function pass(msg){
  console.log('PASS:', msg)
}

// check index.html meta description
const index = fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8')
if(/<meta\s+name="description"/i.test(index)) pass('index.html has meta description')
else fail('index.html missing meta description')

// check projects data exists and each has slug and title
const projectsPath = path.join(__dirname,'..','src','data','projects.js')
if(!fs.existsSync(projectsPath)) fail('projects data file missing')
else{
  const content = fs.readFileSync(projectsPath,'utf8')
  const slugs = content.match(/slug:\s*'([a-z0-9-]+)'/gi) || []
  const titles = content.match(/title:\s*'([^']+)'/gi) || []
  if(slugs.length >= 1) pass('projects file contains slugs')
  else fail('no project slugs found')
  if(titles.length >= 1) pass('projects file contains titles')
  else fail('no project titles found')
}

// check contact file
const contactPath = path.join(__dirname,'..','src','data','contact.js')
if(fs.existsSync(contactPath)) pass('contact data file exists')
else fail('contact data file missing')

console.log('\nSmoke checks complete. Exit code:', process.exitCode || 0)
