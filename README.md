# Nishanth S — Student Portfolio

A responsive student portfolio website built using
HTML, CSS and vanilla JavaScript.

## Features

- Responsive desktop and mobile design
- Light and dark mode
- Persistent theme preference
- Sticky navigation
- Mobile hamburger menu
- Automatic certificate sorting
- Certificate category filters
- Full-size certificate preview
- Technical skill tags
- Dynamic projects and achievements
- Contact links
- GitHub Pages compatibility

No frameworks, backend, installation or build tools
are required.

---

## Folder Structure

portfolio/
├── index.html
├── style.css
├── script.js
├── data.js
├── README.md
└── images/
    ├── profile.jpg
    └── certificates/
        ├── deloitte-data-analytics.jpg
        ├── gradient-hackathon.jpg
        ├── iit-bombay-iot.jpg
        ├── skill-india-iot.jpg
        ├── ibm-python.jpg
        ├── infosys-python.jpg
        └── oracle-cloud-ai.jpg

---

## 1. How to Run Locally

1. Download or create the portfolio folder.
2. Place all files in their correct locations.
3. Open the portfolio folder.
4. Double-click index.html.
5. The website will open in your browser.

No installation is required.

For a local development server, you may also use
the Live Server extension in Visual Studio Code.

---

## 2. How to Update Personal Information

Open data.js using a text editor such as:

- Visual Studio Code
- Notepad
- Notepad++

Find the personal object.

Update your name, tagline, introduction, college,
course, specialization, year, batch or career goal.

Save the file and refresh the website.

IMPORTANT:
For routine content updates, only edit data.js.

Do not change index.html, style.css or script.js.

---

## 3. How to Add a Certificate

### Step 1: Prepare the image

Save your certificate as a JPG, PNG or WebP image.

Example:

my-new-certificate.jpg

Use lowercase filenames without spaces.

### Step 2: Add the image

Place the image inside:

images/certificates/

Example:

images/certificates/my-new-certificate.jpg

### Step 3: Open data.js

Find:

certificates: [

### Step 4: Copy a certificate block

Copy the following object:

{
  title: "Certificate Title",
  issuer: "Issuing Organization",
  date: "2026-12-21",
  category: "Python",
  description: "Optional description.",
  image: "images/certificates/my-new-certificate.jpg",
  verifyUrl: ""
},

### Step 5: Change the details

Replace the example text with your actual
certificate information.

Use the date format:

YYYY-MM-DD

For example:

2026-12-21

### Step 6: Choose a category

Available categories:

- Data Science
- Python
- IoT
- Cloud and AI
- Hackathon

New categories are also added to the filter
automatically.

### Step 7: Add a verification link (optional)

If your certificate has an official verification
URL, enter it in verifyUrl.

Example:

verifyUrl: "YOUR_OFFICIAL_VERIFICATION_URL"

If you do not have a verification URL, leave:

verifyUrl: ""

The Verify button will remain hidden.

### Step 8: Save and refresh

Save data.js.

Refresh the website.

The new certificate appears automatically.

Certificates are sorted by date, newest first.

Clicking a certificate opens its full image.

IMPORTANT:
Make sure every certificate object is separated
from the next object by a comma.

---

## 4. How to Add a Project

Open data.js and find:

projects: [

Add a project object inside the array.

Example template:

{
  title: "Your Project Title",
  description: "Describe what your project does.",
  tools: ["Python", "NumPy"],
  github: "YOUR_REAL_GITHUB_PROJECT_URL"
},

Replace all example values with your real
project information.

Save the file and refresh the website.

The project card will appear automatically.

If the projects array is empty, the website
displays "Projects coming soon".

---

## 5. How to Add a Skill

Open data.js and find the skills array.

To add a skill to an existing group, add
the skill name inside its items array.

Example:

{
  group: "Programming",
  items: [
    "C",
    "Python",
    "MATLAB"
  ]
},

To create a new skill group, copy the entire
group object and change its contents.

Skills appear as grouped tags, not percentage
bars.

---

## 6. How to Add an Achievement

Open data.js and find:

achievements: [

Add an object using this template:

{
  title: "Achievement Title",
  description: "Describe the achievement.",
  date: "YYYY-MM-DD"
},

Replace the template values with your real
achievement details.

Save and refresh.

The Achievements section appears automatically
when at least one achievement is added.

It remains hidden when the array is empty.

---

## 7. How to Update Contact Links

Open data.js and find:

contact: {
  email: "your-email",
  linkedin: "your-linkedin-url",
  github: "your-github-url"
}

Update the values and save.

The email button uses a mailto link.

LinkedIn and GitHub open in a new tab.

No backend or contact form service is required.

---

## 8. How to Change the Profile Photo

Replace:

images/profile.jpg

with your new photo.

Keep the same filename.

Alternatively, update personal.profileImage
in data.js to point to a different image.

A square image works best.

---

## 9. How to Upload to GitHub

### Step 1: Create a GitHub account

Visit:

https://github.com

Sign up or log in.

### Step 2: Create a repository

1. Click the + button.
2. Select New repository.
3. Enter the repository name:

   portfolio

4. Select Public.
5. Click Create repository.

### Step 3: Upload your files

1. Open your new repository.
2. Click Add file.
3. Select Upload files.
4. Open your local portfolio folder.
5. Drag all its contents into GitHub.
6. Include the images folder.
7. Enter a commit message:

   Add student portfolio

8. Click Commit changes.

IMPORTANT:

index.html must be at the root of the
repository, not inside an extra portfolio
folder.

The repository should look like this:

portfolio/
├── index.html
├── style.css
├── script.js
├── data.js
├── README.md
└── images/

---

## 10. How to Publish with GitHub Pages

### Step 1: Open repository settings

Open your portfolio repository.

Click Settings.

### Step 2: Open Pages

In the left sidebar, find:

Pages

Click it.

### Step 3: Select the deployment source

Under Build and deployment:

Source:
Deploy from a branch

Branch:
main

Folder:
 / (root)

Click Save.

### Step 4: Wait for deployment

GitHub will publish your website.

This may take a few minutes.

Refresh the Pages settings screen.

### Step 5: Open your website

GitHub will display the published URL.

For this repository, the expected URL is:

https://nishanth0675.github.io/portfolio/

Use the actual URL displayed by GitHub.

---

## 11. How to Update the Published Website

### Option A: Edit data.js on GitHub

1. Open your repository.
2. Click data.js.
3. Click the pencil icon.
4. Make your changes.
5. Click Commit changes.
6. Wait for GitHub Pages to redeploy.

### Option B: Upload a new certificate

1. Open images/certificates/ on GitHub.
2. Click Add file.
3. Select Upload files.
4. Upload the new certificate image.
5. Commit the changes.
6. Edit data.js to add the certificate block.
7. Commit the changes again.

The website updates automatically after deployment.

---

## 12. Common Problems

### Certificate image is missing

Check that:

- The image exists in images/certificates/.
- The filename matches data.js exactly.
- The extension matches the actual file.
- Capitalization matches.

GitHub Pages is case-sensitive.

### Website shows a blank page

Check that:

- data.js exists.
- script.js exists.
- All filenames are correct.
- JavaScript is enabled.
- Commas and quotation marks in data.js
  are correctly placed.

### GitHub Pages shows a 404 error

Check that:

- GitHub Pages is enabled.
- The correct branch is selected.
- The root folder is selected.
- index.html is in the repository root.
- Deployment has completed.

### Changes are not visible

Wait for the latest deployment to finish.

Refresh the page.

Try a hard refresh if necessary.

---

## 13. Important Editing Rules

- Keep all content in data.js.
- Use YYYY-MM-DD for dates.
- Separate array objects with commas.
- Use matching image filenames.
- Use real project and verification links.
- Never add private passwords or API keys.
- Remember that public repositories and
  published portfolio content are public.

---

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages

No build tools or external libraries required.