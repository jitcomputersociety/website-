// Use local asset paths relative to index.html and verified public links.
const chapter = {
  registration: '',
  events: [], // {title, date:'YYYY-MM-DD', category, venue, description, poster, registration}
  projects: [], // {title, image, description, technologies:['HTML'], url}
  team: [], // {name, role, photo}
  gallery: [{src:'assets/campus.webp',caption:'John Cox CSI campus, Thiruvananthapuram'}],
  topics: [
    ['AI & machine learning','Train a classifier, then explore the cases it gets wrong.'],
    ['Web development','Build a responsive web page with keyboard-friendly navigation.'],
    ['Cybersecurity','Learn how to recognise phishing and protect your accounts.'],
    ['Cloud computing','Deploy an app and measure how quickly it responds.'],
    ['App development','Prototype a mobile tool for a campus problem.'],
    ['Open source','Fix a documentation issue and send your first pull request.'],
    ['Data science','Turn an open dataset into a visual story.'],
    ['UI/UX design','Sketch a workflow and test it with classmates.']
  ]
}
