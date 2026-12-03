const studyNotes = {
  HTML: {
    "HTML Introduction": {
      definition:
        "HTML stands for HyperText Markup Language. It is used to create the structure of web pages.",
      uses: [
        "Create web pages",
        "Display text and images",
        "Create forms and tables",
        "Connect web pages",
      ],
      example: `<html>
  <body>
    <h1>Hello World</h1>
    <p>Welcome to StudyNest</p>
  </body>
</html>`,
      output: "Hello World - Welcome to StudyNest",
    },

    "HTML History": {
      definition:
        "HTML was created by Tim Berners-Lee in 1991. It has evolved through several versions.",
      uses: [
        "Understand web development history",
        "Understand modern HTML standards",
      ],
      example: `HTML - 1991
HTML 2.0 - 1995
HTML 4.01 - 1999
HTML5 - 2014`,
      output: "Evolution of HTML versions",
    },

    "HTML Features": {
      definition:
        "HTML is a simple markup language that supports multimedia, links, forms and semantic elements.",
      uses: [
        "Create website structures",
        "Display multimedia",
        "Create accessible web pages",
      ],
      example: `<h1>My Website</h1>
<p>Welcome</p>
<img src="photo.jpg" alt="Photo">`,
      output: "Heading, paragraph and image",
    },

    "HTML Structure": {
      definition:
        "HTML structure defines the basic arrangement of an HTML document.",
      uses: ["Organize web pages", "Separate metadata and visible content"],
      example: `<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Welcome</h1>
  </body>
</html>`,
      output: "Welcome",
    },

    DOCTYPE: {
      definition: "DOCTYPE tells the browser to use modern HTML standards.",
      uses: ["Enable standards mode", "Maintain consistent rendering"],
      example: `<!DOCTYPE html>`,
      output: "Browser renders the page in standards mode",
    },

    "HTML Head": {
      definition:
        "The head element contains information about the HTML document.",
      uses: ["Set page title", "Connect CSS files", "Add metadata"],
      example: `<head>
  <title>StudyNest</title>
  <link rel="stylesheet" href="style.css">
</head>`,
      output: "StudyNest appears in the browser tab",
    },

    "HTML Body": {
      definition:
        "The body element contains the visible content of a web page.",
      uses: [
        "Display headings",
        "Display images and text",
        "Display buttons and forms",
      ],
      example: `<body>
  <h1>Hello</h1>
  <p>Welcome Student</p>
</body>`,
      output: "Hello - Welcome Student",
    },

    "Meta Tags": {
      definition: "Meta tags provide information about a web page.",
      uses: [
        "Set character encoding",
        "Support responsive design",
        "Provide page descriptions",
      ],
      example: `<meta charset="UTF-8">
<meta name="viewport"
content="width=device-width, initial-scale=1.0">`,
      output: "Supports UTF-8 text and mobile layouts",
    },

    "HTML Headings": {
      definition:
        "HTML headings define titles and section headings from h1 to h6.",
      uses: [
        "Organize content",
        "Improve readability",
        "Define document hierarchy",
      ],
      example: `<h1>Main Heading</h1>
<h2>Sub Heading</h2>
<h3>Small Heading</h3>`,
      output: "Three headings with different levels",
    },

    "HTML Paragraph": {
      definition: "The p tag defines a paragraph of text.",
      uses: ["Display text", "Organize written content"],
      example: `<p>Welcome to StudyNest.</p>`,
      output: "Welcome to StudyNest.",
    },

    "HTML Comments": {
      definition:
        "Comments are notes in HTML code that are not displayed on the web page.",
      uses: ["Explain code", "Temporarily hide markup"],
      example: `<!-- This is a comment -->
<p>Hello Student</p>`,
      output: "Hello Student",
    },

    "HTML Text Formatting": {
      definition:
        "HTML formatting elements change the appearance or meaning of text.",
      uses: [
        "Display bold text",
        "Emphasize important content",
        "Display italic text",
      ],
      example: `<b>Bold</b>
<i>Italic</i>
<strong>Important</strong>
<mark>Highlighted</mark>`,
      output: "Bold, italic, important and highlighted text",
    },

    "HTML Links": {
      definition:
        "The anchor tag creates hyperlinks to other pages or resources.",
      uses: ["Navigate between pages", "Open websites", "Link documents"],
      example: `<a href="https://www.google.com">
  Open Google
</a>`,
      output: "Clickable Open Google link",
    },

    "HTML Images": {
      definition: "The img tag displays an image on a web page.",
      uses: ["Display photos", "Display logos", "Display illustrations"],
      example: `<img src="photo.jpg"
alt="Student Photo" width="200">`,
      output: "Student image with width of 200 pixels",
    },

    "HTML Audio": {
      definition: "The audio element embeds sound in a web page.",
      uses: ["Play music", "Play recorded lectures"],
      example: `<audio controls>
  <source src="lecture.mp3" type="audio/mpeg">
</audio>`,
      output: "Audio player with playback controls",
    },

    "HTML Video": {
      definition: "The video element embeds video content in a web page.",
      uses: ["Display video lectures", "Display tutorials"],
      example: `<video width="400" controls>
  <source src="lecture.mp4" type="video/mp4">
</video>`,
      output: "Video player with playback controls",
    },

    "HTML Lists": {
      definition: "HTML lists display a collection of related items.",
      uses: ["Create ordered lists", "Create unordered lists", "Display menus"],
      example: `<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>

<ol>
  <li>Java</li>
  <li>React</li>
</ol>`,
      output: "Bulleted and numbered lists",
    },

    "HTML Tables": {
      definition: "HTML tables display data in rows and columns.",
      uses: [
        "Display student records",
        "Display reports",
        "Display structured data",
      ],
      example: `<table border="1">
  <tr>
    <th>Name</th>
    <th>Marks</th>
  </tr>
  <tr>
    <td>Rahul</td>
    <td>90</td>
  </tr>
</table>`,
      output: "Table containing Rahul and 90 marks",
    },

    "HTML Forms": {
      definition: "HTML forms collect information from users.",
      uses: ["Registration", "Login", "Collect feedback"],
      example: `<form>
  <input type="text" placeholder="Name">
  <input type="email" placeholder="Email">
  <button type="submit">Submit</button>
</form>`,
      output: "Name field, email field and submit button",
    },

    "Input Types": {
      definition:
        "Input types define the kind of information accepted by an input field.",
      uses: ["Collect text", "Collect passwords", "Select dates and numbers"],
      example: `<input type="text">
<input type="password">
<input type="email">
<input type="number">
<input type="date">`,
      output: "Five different input fields",
    },

    "Select and Option": {
      definition: "The select and option elements create a dropdown list.",
      uses: ["Select courses", "Select cities", "Select categories"],
      example: `<select>
  <option>HTML</option>
  <option>CSS</option>
  <option>Java</option>
</select>`,
      output: "Dropdown containing HTML, CSS and Java",
    },

    Textarea: {
      definition: "Textarea creates a multi-line text input field.",
      uses: ["Write feedback", "Enter addresses", "Write messages"],
      example: `<textarea rows="4"
placeholder="Enter message"></textarea>`,
      output: "Multi-line message box",
    },

    Label: {
      definition: "The label element describes a form control.",
      uses: ["Identify input fields", "Improve form accessibility"],
      example: `<label for="name">Name</label>
<input id="name" type="text">`,
      output: "Name label with text input",
    },

    Fieldset: {
      definition: "Fieldset groups related form controls.",
      uses: ["Organize forms", "Group personal details"],
      example: `<fieldset>
  <legend>Personal Details</legend>
  <input type="text" placeholder="Name">
</fieldset>`,
      output: "Grouped personal details form",
    },

    "HTML Attributes": {
      definition:
        "Attributes provide additional information about HTML elements.",
      uses: [
        "Set element identifiers",
        "Set image sources",
        "Set links and styles",
      ],
      example: `<p id="intro" class="text">
  Hello
</p>`,
      output: "Hello paragraph with id and class attributes",
    },

    "HTML Entities": {
      definition: "HTML entities represent reserved or special characters.",
      uses: ["Display copyright symbols", "Display reserved HTML characters"],
      example: `&lt;
&gt;
&amp;
&copy;`,
      output: "< > & ©",
    },

    "Semantic HTML": {
      definition:
        "Semantic HTML uses elements that describe the meaning of their content.",
      uses: [
        "Improve accessibility",
        "Organize web pages",
        "Improve code readability",
      ],
      example: `<header>StudyNest</header>
<main>Course Content</main>
<footer>Copyright</footer>`,
      output: "Structured header, main content and footer",
    },

    Header: {
      definition: "The header element represents introductory content.",
      uses: [
        "Display website name",
        "Display logos",
        "Display introductory content",
      ],
      example: `<header>
  <h1>StudyNest</h1>
</header>`,
      output: "StudyNest heading",
    },

    Nav: {
      definition: "The nav element contains major navigation links.",
      uses: ["Create navigation menus", "Navigate between pages"],
      example: `<nav>
  <a href="/">Home</a>
  <a href="/courses">Courses</a>
</nav>`,
      output: "Home and Courses navigation links",
    },

    Main: {
      definition:
        "The main element contains the primary content of a document.",
      uses: ["Display main page content", "Improve document structure"],
      example: `<main>
  <h2>Our Courses</h2>
</main>`,
      output: "Our Courses",
    },

    Section: {
      definition:
        "The section element groups related content under a common theme.",
      uses: ["Organize content", "Create website sections"],
      example: `<section>
  <h2>About Us</h2>
  <p>Learn with StudyNest.</p>
</section>`,
      output: "About Us section",
    },

    Article: {
      definition:
        "The article element represents independent, self-contained content.",
      uses: ["Display blog posts", "Display news articles"],
      example: `<article>
  <h2>Learn Java</h2>
  <p>Java is a programming language.</p>
</article>`,
      output: "Learn Java article",
    },

    Aside: {
      definition:
        "The aside element contains content indirectly related to the main content.",
      uses: ["Display sidebars", "Display related links"],
      example: `<aside>
  <h3>Related Courses</h3>
  <p>React and Java</p>
</aside>`,
      output: "Related Courses sidebar content",
    },

    Footer: {
      definition:
        "The footer element represents footer information for a page or section.",
      uses: ["Display copyright", "Display contact information"],
      example: `<footer>
  <p>Copyright StudyNest</p>
</footer>`,
      output: "Copyright StudyNest",
    },

    Div: {
      definition: "The div element is a generic block-level container.",
      uses: ["Group HTML elements", "Create layouts", "Apply CSS styles"],
      example: `<div style="background: lightblue;">
  <h2>Welcome</h2>
</div>`,
      output: "Welcome inside a light blue container",
    },

    Span: {
      definition: "The span element is a generic inline container.",
      uses: ["Style part of a sentence", "Group inline content"],
      example: `<p>Hello
<span style="color:red;">Student</span>
</p>`,
      output: "Hello Student, with Student in red",
    },

    HTML5: {
      definition:
        "HTML5 introduced modern web features including semantic elements and native multimedia support.",
      uses: [
        "Play audio and video",
        "Create semantic layouts",
        "Use modern form controls",
      ],
      example: `<!DOCTYPE html>
<main>
  <video controls src="video.mp4"></video>
  <input type="date">
</main>`,
      output: "Video player and date input",
    },

    "HTML Accessibility": {
      definition:
        "HTML accessibility makes websites usable by people with different abilities.",
      uses: [
        "Support screen readers",
        "Support keyboard navigation",
        "Improve usability",
      ],
      example: `<img src="logo.png" alt="StudyNest Logo">
<label for="email">Email</label>
<input id="email" type="email">`,
      output: "Image with alternative text and accessible input",
    },

    "HTML Best Practices": {
      definition:
        "HTML best practices are recommended methods for writing clean, valid and accessible HTML.",
      uses: [
        "Improve code quality",
        "Improve maintainability",
        "Improve accessibility",
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>StudyNest</title>
</head>
<body>
  <main>
    <h1>Welcome</h1>
  </main>
</body>
</html>`,
      output: "A well-structured web page displaying Welcome",
    },
  },
};

//CSS Notes   

studyNotes.CSS = Object.fromEntries(
  [
    [
      "CSS Introduction",
      "CSS stands for Cascading Style Sheets. It is used to style HTML elements.",
      "Design web pages, change colors and create layouts.",
      "h1 { color: blue; }",
      "Heading appears in blue.",
    ],
    [
      "CSS Syntax",
      "CSS syntax consists of a selector, property and value.",
      "Apply styles to HTML elements.",
      "p { color: red; }",
      "Paragraph text appears in red.",
    ],
    [
      "Inline CSS",
      "Inline CSS applies styles directly to an HTML element.",
      "Style individual HTML elements.",
      '<h1 style="color: red;">Hello</h1>',
      "Red heading.",
    ],
    [
      "Internal CSS",
      "Internal CSS is written inside the style tag of an HTML document.",
      "Style a single web page.",
      "<style> h1 { color: blue; } </style>",
      "Headings appear in blue.",
    ],
    [
      "External CSS",
      "External CSS is written in a separate CSS file.",
      "Reuse styles across multiple web pages.",
      '<link rel="stylesheet" href="style.css">',
      "Styles from style.css are applied.",
    ],
    [
      "CSS Selectors",
      "CSS selectors identify HTML elements to be styled.",
      "Select specific elements.",
      ".box { color: green; }",
      "Elements with class box appear in green.",
    ],
    [
      "Universal Selector",
      "The universal selector selects all HTML elements.",
      "Apply common styles to all elements.",
      "* { margin: 0; padding: 0; }",
      "Default margins and padding are removed.",
    ],
    [
      "Element Selector",
      "An element selector selects elements by tag name.",
      "Style elements of the same type.",
      "p { color: blue; }",
      "All paragraphs appear in blue.",
    ],
    [
      "Class Selector",
      "A class selector selects elements using their class attribute.",
      "Apply reusable styles.",
      ".card { background: yellow; }",
      "Elements with class card have a yellow background.",
    ],
    [
      "ID Selector",
      "An ID selector selects an element using its unique ID.",
      "Style a specific element.",
      "#title { color: red; }",
      "The element with ID title appears in red.",
    ],
    [
      "Group Selector",
      "A group selector applies the same styles to multiple selectors.",
      "Reduce repeated CSS code.",
      "h1, h2, p { color: blue; }",
      "Headings and paragraphs appear in blue.",
    ],
    [
      "Attribute Selector",
      "An attribute selector selects elements based on their attributes.",
      "Style specific input types.",
      'input[type="text"] { border: 1px solid blue; }',
      "Text inputs have blue borders.",
    ],
    [
      "Pseudo Classes",
      "Pseudo classes style elements in a specific state.",
      "Create hover and focus effects.",
      "button:hover { background: green; }",
      "Button becomes green when hovered.",
    ],
    [
      "Pseudo Elements",
      "Pseudo elements style a specific part of an element or insert generated content.",
      "Style first letters and add decorative content.",
      "p::first-letter { font-size: 30px; }",
      "The first letter becomes larger.",
    ],
    [
      "CSS Colors",
      "CSS colors define the color of text, backgrounds and borders.",
      "Improve website appearance.",
      "h1 { color: #ff0000; }",
      "Red heading.",
    ],
    [
      "CSS Background",
      "CSS background properties control an element's background.",
      "Add background colors and images.",
      "body { background-color: lightblue; }",
      "Light blue page background.",
    ],
    [
      "CSS Borders",
      "Borders create outlines around elements.",
      "Separate and highlight elements.",
      ".box { border: 2px solid black; }",
      "A box with a black border.",
    ],
    [
      "Border Radius",
      "Border radius rounds the corners of an element.",
      "Create rounded cards and buttons.",
      ".box { border-radius: 15px; }",
      "A box with rounded corners.",
    ],
    [
      "Width",
      "Width defines the horizontal size of an element.",
      "Control element size.",
      ".box { width: 200px; }",
      "Box width is 200 pixels.",
    ],
    [
      "Height",
      "Height defines the vertical size of an element.",
      "Control element height.",
      ".box { height: 100px; }",
      "Box height is 100 pixels.",
    ],
    [
      "Margin",
      "Margin creates space outside an element's border.",
      "Separate elements.",
      ".box { margin: 20px; }",
      "20 pixels of outer spacing.",
    ],
    [
      "Padding",
      "Padding creates space between content and its border.",
      "Add inner spacing.",
      ".box { padding: 20px; }",
      "20 pixels of inner spacing.",
    ],
    [
      "Box Model",
      "The CSS box model consists of content, padding, border and margin.",
      "Understand element size and spacing.",
      ".box { width: 100px; padding: 10px; border: 2px solid; margin: 20px; }",
      "Content, padding, border and margin form the box.",
    ],
    [
      "Box Sizing",
      "Box sizing controls how width and height are calculated.",
      "Create predictable layouts.",
      ".box { box-sizing: border-box; width: 200px; }",
      "The 200px width includes padding and border.",
    ],
    [
      "Display",
      "The display property controls how an element participates in layout.",
      "Create block, inline, flex and grid layouts.",
      ".box { display: block; }",
      "The element behaves as a block.",
    ],
    [
      "Visibility",
      "Visibility controls whether an element is visible.",
      "Hide elements while preserving their layout space.",
      ".box { visibility: hidden; }",
      "The box is hidden but its space remains.",
    ],
    [
      "Overflow",
      "Overflow controls content that exceeds an element's dimensions.",
      "Manage scrolling and overflowing content.",
      ".box { height: 100px; overflow: auto; }",
      "Scrollbars appear when needed.",
    ],
    [
      "Position",
      "Position controls how an element is positioned on a page.",
      "Create fixed, relative and absolute layouts.",
      ".box { position: fixed; top: 0; }",
      "The box stays at the top while scrolling.",
    ],
    [
      "Z Index",
      "Z-index controls the stacking order of applicable elements.",
      "Manage overlapping elements.",
      ".box { position: relative; z-index: 10; }",
      "The box can appear above lower layers in the same stacking context.",
    ],
    [
      "Float",
      "Float places an element to the left or right and allows content to wrap around it.",
      "Wrap text around images.",
      "img { float: left; }",
      "Text wraps around the left-aligned image.",
    ],
    [
      "Text Properties",
      "Text properties control the alignment, decoration and spacing of text.",
      "Improve text presentation.",
      "p { text-align: center; }",
      "Paragraph text appears centered.",
    ],
    [
      "Font Properties",
      "Font properties control font family, size, weight and style.",
      "Improve typography.",
      "p { font-size: 20px; font-weight: bold; }",
      "Large bold paragraph text.",
    ],
    [
      "Opacity",
      "Opacity controls the transparency of an element.",
      "Create transparent elements.",
      ".box { opacity: 0.5; }",
      "The box is 50% opaque.",
    ],
    [
      "Shadows",
      "CSS shadows add shadow effects to text or elements.",
      "Create visual depth.",
      ".card { box-shadow: 0 4px 10px gray; }",
      "The card has a shadow.",
    ],
    [
      "Gradients",
      "Gradients create smooth transitions between colors.",
      "Create attractive backgrounds.",
      ".box { background: linear-gradient(red, blue); }",
      "Background changes smoothly from red to blue.",
    ],
    [
      "Transforms",
      "Transforms rotate, scale, move or skew elements.",
      "Create visual transformations.",
      ".box { transform: rotate(45deg); }",
      "The box rotates 45 degrees.",
    ],
    [
      "Transitions",
      "Transitions create smooth changes between CSS property values.",
      "Create smooth hover effects.",
      "button { transition: background 0.5s; } button:hover { background: red; }",
      "Button background changes smoothly.",
    ],
    [
      "Animations",
      "CSS animations change property values over time using keyframes.",
      "Create moving and animated elements.",
      "@keyframes move { from { transform: translateX(0); } to { transform: translateX(100px); } } .box { animation: move 2s infinite alternate; }",
      "The box moves horizontally.",
    ],
    [
      "Flexbox",
      "Flexbox is a one-dimensional layout system for arranging elements in rows or columns.",
      "Align elements and create flexible layouts.",
      ".container { display: flex; justify-content: center; }",
      "Items are centered along the main axis.",
    ],
    [
      "Grid",
      "CSS Grid is a two-dimensional layout system using rows and columns.",
      "Create structured website layouts.",
      ".container { display: grid; grid-template-columns: repeat(3, 1fr); }",
      "Three equal-width columns.",
    ],
    [
      "Responsive Design",
      "Responsive design adapts web pages to different screen sizes.",
      "Support mobile, tablet and desktop devices.",
      "img { max-width: 100%; height: auto; }",
      "Images resize according to available space.",
    ],
    [
      "Media Queries",
      "Media queries apply CSS based on device or viewport conditions.",
      "Create responsive layouts.",
      "@media (max-width: 768px) { .box { width: 100%; } }",
      "Box becomes full width on smaller screens.",
    ],
    [
      "CSS Variables",
      "CSS variables are custom properties that store reusable values.",
      "Reuse colors and spacing values.",
      ":root { --primary: blue; } h1 { color: var(--primary); }",
      "Heading appears in blue.",
    ],
    [
      "CSS Units",
      "CSS units define measurements using values such as px, rem, em and percent.",
      "Control sizes and responsive spacing.",
      ".box { width: 50%; font-size: 1rem; }",
      "Box uses half the containing block's width.",
    ],
    [
      "CSS Best Practices",
      "CSS best practices help developers write clean and maintainable styles.",
      "Reduce duplicate code and improve readability.",
      ".card { padding: 16px; border-radius: 8px; }",
      "A reusable and consistently styled card.",
    ],
  ].map(([name, definition, use, example, output]) => [
    name,
    {
      definition,
      uses: [use],
      example,
      output,
    },
  ]),
);


//JAVASCRIPT Notes


studyNotes.JavaScript = Object.fromEntries(
  [
    [
      "JavaScript Introduction",
      "JavaScript is a programming language used to make web pages interactive.",
      "Create interactive websites.",
      "console.log('Hello World');",
      "Hello World",
    ],
    [
      "JavaScript Features",
      "JavaScript supports dynamic typing, functions, events and asynchronous programming.",
      "Build dynamic applications.",
      "let name = 'Student'; console.log(name);",
      "Student",
    ],
    [
      "Variables",
      "Variables store data values.",
      "Store and reuse data.",
      "let age = 20; console.log(age);",
      "20",
    ],
    [
      "var",
      "var declares a function-scoped variable.",
      "Declare variables.",
      "var x = 10; console.log(x);",
      "10",
    ],
    [
      "let",
      "let declares a block-scoped variable that can be reassigned.",
      "Store changing values.",
      "let x = 10; x = 20; console.log(x);",
      "20",
    ],
    [
      "const",
      "const declares a block-scoped binding that cannot be reassigned.",
      "Store fixed references.",
      "const x = 10; console.log(x);",
      "10",
    ],
    [
      "Data Types",
      "Data types describe the kinds of values in JavaScript.",
      "Represent different kinds of data.",
      "console.log(typeof 10);",
      "number",
    ],
    [
      "String",
      "A string represents text.",
      "Store names and messages.",
      "console.log('Hello');",
      "Hello",
    ],
    [
      "Number",
      "Number represents numeric values.",
      "Perform calculations.",
      "console.log(10 + 20);",
      "30",
    ],
    [
      "Boolean",
      "Boolean represents true or false.",
      "Make decisions.",
      "console.log(10 > 5);",
      "true",
    ],
    [
      "Undefined",
      "Undefined is the value of a declared variable without an assigned value.",
      "Identify missing values.",
      "let x; console.log(x);",
      "undefined",
    ],
    [
      "Null",
      "Null represents an intentional absence of a value.",
      "Represent empty values.",
      "let x = null; console.log(x);",
      "null",
    ],
    [
      "Object",
      "An object stores properties as key-value pairs.",
      "Store structured information.",
      "const user = {name: 'Rahul'}; console.log(user.name);",
      "Rahul",
    ],
    [
      "Array",
      "An array stores an ordered collection of values.",
      "Store multiple values.",
      "const a = [10, 20, 30]; console.log(a[0]);",
      "10",
    ],
    [
      "Operators",
      "Operators perform operations on values.",
      "Calculate and compare values.",
      "console.log(5 + 3);",
      "8",
    ],
    [
      "Arithmetic Operators",
      "Arithmetic operators perform mathematical calculations.",
      "Addition, subtraction and multiplication.",
      "console.log(10 * 5);",
      "50",
    ],
    [
      "Assignment Operators",
      "Assignment operators assign or update values.",
      "Update variables.",
      "let x = 10; x += 5; console.log(x);",
      "15",
    ],
    [
      "Comparison Operators",
      "Comparison operators compare values.",
      "Check conditions.",
      "console.log(10 === 10);",
      "true",
    ],
    [
      "Logical Operators",
      "Logical operators combine or negate conditions.",
      "Check multiple conditions.",
      "console.log(true && false);",
      "false",
    ],
    [
      "Ternary Operator",
      "The ternary operator selects a value based on a condition.",
      "Write short conditional expressions.",
      "console.log(18 >= 18 ? 'Adult' : 'Minor');",
      "Adult",
    ],
    [
      "Type Conversion",
      "Type conversion changes a value from one data type to another.",
      "Convert strings into numbers.",
      "console.log(Number('10') + 5);",
      "15",
    ],
    [
      "Strings",
      "Strings are sequences of characters.",
      "Store text.",
      "console.log('Study' + 'Nest');",
      "StudyNest",
    ],
    [
      "String Methods",
      "String methods perform operations on strings.",
      "Modify and search text.",
      "console.log('hello'.toUpperCase());",
      "HELLO",
    ],
    [
      "Arrays",
      "Arrays store multiple values using numeric indexes.",
      "Manage collections.",
      "console.log([10, 20, 30].length);",
      "3",
    ],
    [
      "Array Methods",
      "Array methods process array elements.",
      "Add, remove, filter and transform values.",
      "console.log([1, 2, 3].map(x => x * 2));",
      "[2, 4, 6]",
    ],
    [
      "Objects",
      "Objects group related properties and methods.",
      "Represent users and products.",
      "const s = {name: 'Amit', age: 20}; console.log(s.age);",
      "20",
    ],
    [
      "Object Methods",
      "Object methods are functions associated with objects or provided by Object.",
      "Access object information.",
      "console.log(Object.keys({name: 'Amit', age: 20}));",
      "['name', 'age']",
    ],
    [
      "Functions",
      "A function is a reusable block of code.",
      "Avoid repeated code.",
      "function add(a,b) { return a+b; } console.log(add(5,3));",
      "8",
    ],
    [
      "Arrow Functions",
      "Arrow functions provide a concise function expression syntax.",
      "Write short functions.",
      "const add = (a,b) => a+b; console.log(add(5,5));",
      "10",
    ],
    [
      "Callback Functions",
      "A callback is a function passed to another function.",
      "Handle events and asynchronous tasks.",
      "function run(fn) { fn(); } run(() => console.log('Hello'));",
      "Hello",
    ],
    [
      "Conditional Statements",
      "Conditional statements execute code based on conditions.",
      "Make decisions.",
      "if (10 > 5) console.log('Yes');",
      "Yes",
    ],
    [
      "if Statement",
      "The if statement executes code when a condition is truthy.",
      "Check conditions.",
      "if (20 > 10) console.log('Greater');",
      "Greater",
    ],
    [
      "if else",
      "If else selects between two blocks of code.",
      "Handle alternative conditions.",
      "if (5 % 2 === 0) console.log('Even'); else console.log('Odd');",
      "Odd",
    ],
    [
      "switch",
      "Switch selects a matching case based on a value.",
      "Handle multiple choices.",
      "switch(1) { case 1: console.log('Monday'); break; }",
      "Monday",
    ],
    [
      "Loops",
      "Loops repeat a block of code.",
      "Automate repeated tasks.",
      "for(let i=1; i<=3; i++) console.log(i);",
      "1, 2, 3",
    ],
    [
      "for Loop",
      "A for loop repeats code using initialization, condition and update expressions.",
      "Repeat code a known number of times.",
      "for(let i=1; i<=3; i++) console.log(i);",
      "1, 2, 3",
    ],
    [
      "while Loop",
      "A while loop runs while its condition is truthy.",
      "Repeat conditional tasks.",
      "let i=1; while(i<=3) { console.log(i); i++; }",
      "1, 2, 3",
    ],
    [
      "do while Loop",
      "A do while loop executes its body at least once.",
      "Run code before checking a condition.",
      "let i=1; do { console.log(i); i++; } while(i<=3);",
      "1, 2, 3",
    ],
    [
      "for of Loop",
      "For of iterates over values of an iterable.",
      "Read array values.",
      "for(const x of [10,20,30]) console.log(x);",
      "10, 20, 30",
    ],
    [
      "for in Loop",
      "For in iterates over enumerable string property keys.",
      "Read object property names.",
      "for(const key in {name:'Amit', age:20}) console.log(key);",
      "name, age",
    ],
    [
      "break",
      "Break exits a loop or switch statement.",
      "Stop iteration.",
      "for(let i=1;i<=5;i++){ if(i===3) break; console.log(i); }",
      "1, 2",
    ],
    [
      "continue",
      "Continue skips the remaining code in the current loop iteration.",
      "Skip selected values.",
      "for(let i=1;i<=3;i++){ if(i===2) continue; console.log(i); }",
      "1, 3",
    ],
    [
      "Scope",
      "Scope determines where variables can be accessed.",
      "Control variable accessibility.",
      "{ let x=10; console.log(x); }",
      "10",
    ],
    [
      "Hoisting",
      "Hoisting describes how declarations are processed before code execution.",
      "Understand declaration behavior.",
      "console.log(x); var x=10;",
      "undefined",
    ],
    [
      "DOM",
      "DOM stands for Document Object Model. It represents a web document as objects.",
      "Access HTML elements.",
      "console.log(document.title);",
      "Current page title",
    ],
    [
      "DOM Selectors",
      "DOM selectors find HTML elements.",
      "Access specific elements.",
      "document.querySelector('h1');",
      "First matching heading element",
    ],
    [
      "DOM Manipulation",
      "DOM manipulation changes webpage content or structure.",
      "Update website content.",
      "document.querySelector('h1').textContent='Welcome';",
      "Heading changes to Welcome",
    ],
    [
      "Events",
      "Events are notifications of actions such as clicks and keyboard input.",
      "Make websites interactive.",
      "document.addEventListener('click', () => console.log('Clicked'));",
      "Clicked after a click",
    ],
    [
      "Event Handling",
      "Event handling executes code in response to events.",
      "Handle user actions.",
      "document.querySelector('button').addEventListener('click', () => alert('Hello'));",
      "Alert appears on button click",
    ],
    [
      "Form Validation",
      "Form validation checks whether user input meets requirements.",
      "Prevent invalid form submissions.",
      "let name=''; if(!name.trim()) console.log('Name required');",
      "Name required",
    ],
    [
      "Local Storage",
      "Local storage stores data in the browser across sessions.",
      "Save user preferences.",
      "localStorage.setItem('name','Amit'); console.log(localStorage.getItem('name'));",
      "Amit",
    ],
    [
      "Session Storage",
      "Session storage stores data for a browser tab's page session.",
      "Store temporary session data.",
      "sessionStorage.setItem('course','Java'); console.log(sessionStorage.getItem('course'));",
      "Java",
    ],
    [
      "JSON",
      "JSON stands for JavaScript Object Notation. It is a text-based data format.",
      "Exchange data between frontend and backend.",
      "console.log(JSON.stringify({name:'Amit'}));",
      '{"name":"Amit"}',
    ],
    [
      "Date",
      "The Date object represents dates and times.",
      "Display and calculate dates.",
      "console.log(new Date(2026,0,1).getFullYear());",
      "2026",
    ],
    [
      "Math",
      "Math provides mathematical constants and functions.",
      "Perform mathematical calculations.",
      "console.log(Math.sqrt(25));",
      "5",
    ],
    [
      "Regular Expressions",
      "Regular expressions define patterns for matching text.",
      "Search and validate text.",
      "console.log(/^\\d+$/.test('123'));",
      "true",
    ],
    [
      "Error Handling",
      "Error handling manages exceptions using try and catch.",
      "Handle runtime errors.",
      "try { throw new Error('Invalid'); } catch(e) { console.log(e.message); }",
      "Invalid",
    ],
    [
      "Promises",
      "A Promise represents the eventual completion or failure of an asynchronous operation.",
      "Manage asynchronous tasks.",
      "Promise.resolve('Success').then(console.log);",
      "Success",
    ],
    [
      "async await",
      "Async and await simplify promise-based asynchronous code.",
      "Handle asynchronous operations.",
      "async function run(){ console.log(await Promise.resolve('Done')); } run();",
      "Done",
    ],
    [
      "Fetch API",
      "Fetch API sends HTTP requests and returns promises.",
      "Connect frontend with backend.",
      "fetch('http://localhost:8080/api/courses').then(res => res.json()).then(console.log);",
      "Course data if the backend request succeeds",
    ],
    [
      "ES6",
      "ES6 is the 2015 JavaScript standard that introduced features such as let, const and arrow functions.",
      "Write modern JavaScript.",
      "const square = x => x*x; console.log(square(5));",
      "25",
    ],
    [
      "Modules",
      "Modules organize JavaScript code into separate reusable files.",
      "Import and export code.",
      "// math.js\nexport const add = (a,b) => a+b;\n// app.js\nimport { add } from './math.js';\nconsole.log(add(2,3));",
      "5",
    ],
  ].map(([name, definition, use, example, output]) => [
    name,
    {
      definition,
      uses: [use],
      example,
      output,
    },
  ]),
);

export default studyNotes;
