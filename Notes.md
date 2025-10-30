# IST250 Notes <!-- omit in toc -->

- [Lesson 1: Introduction](#lesson-1-introduction)
- [Lesson 2](#lesson-2)
- [Lesson 3: HTML?](#lesson-3-html)
  - [Forms](#forms)
    - [Form widgets](#form-widgets)
  - [Audio and Video](#audio-and-video)
  - [HTML guidelines](#html-guidelines)
  - [Example Form](#example-form)
    - [TODO Create example with all elements](#todo-create-example-with-all-elements)
- [Lesson 4: Using CSS in HTML](#lesson-4-using-css-in-html)
  - [Selectors](#selectors)
  - [Common Properties](#common-properties)
  - [Absolute size](#absolute-size)
  - [Relative size](#relative-size)
  - [Text properties](#text-properties)
  - [CSS variables](#css-variables)
  - [Box model components](#box-model-components)
    - [box sizing](#box-sizing)
  - [Contect width and height](#contect-width-and-height)
    - [Border styles](#border-styles)
- [Lesson 5: JavaScript](#lesson-5-javascript)
  - [Syntax and variables](#syntax-and-variables)
  - [Common JavaScript data types](#common-javascript-data-types)
  - [If Statement](#if-statement)
  - [Operators](#operators)
  - [Conditional (ternary) operator](#conditional-ternary-operator)
  - [switch statement](#switch-statement)
  - [while loop](#while-loop)
  - [do-while loop](#do-while-loop)
  - [for loop](#for-loop)
    - [break and continue](#break-and-continue)
  - [function declaration](#function-declaration)
    - [Function expressions and anonymous functions](#function-expressions-and-anonymous-functions)
    - [Arrow functions](#arrow-functions)
  - [var and scope](#var-and-scope)
  - [Array](#array)
    - [Adding and removing elements](#adding-and-removing-elements)
    - [looping through an array](#looping-through-an-array)
      - [arrayName.length](#arraynamelength)
      - [for-of loop](#for-of-loop)
      - [forEach()](#foreach)
    - [Searching an Array](#searching-an-array)
    - [Sortying an array](#sortying-an-array)
- [Lesson 6: Arranging Content and Data](#lesson-6-arranging-content-and-data)
  - [Flexbox](#flexbox)
    - [flex container properties](#flex-container-properties)
    - [flex-item properties](#flex-item-properties)
  - [Positioning elements](#positioning-elements)
  - [Special effects](#special-effects)
  - [Styling forms](#styling-forms)
    - [Improving text input fields](#improving-text-input-fields)
    - [Styling radio buttons and checkboxes](#styling-radio-buttons-and-checkboxes)
  - [Sass](#sass)
  - [Advertisement example](#advertisement-example)
    - [Grid templete example](#grid-templete-example)
- [Lesson 7: Responsive and Mobile-First Web Design](#lesson-7-responsive-and-mobile-first-web-design)
  - [zybooks 9](#zybooks-9)
    - [Mobile development tools](#mobile-development-tools)
    - [Viewport](#viewport)
    - [Media queries](#media-queries)
    - [Responsive images](#responsive-images)
      - [picture element](#picture-element)
    - [Example: Responsive band webpage](#example-responsive-band-webpage)

## Lesson 1: Introduction

A modern webpage is composed of HTML, CSS, and JavaScript.

- **HTML** defines the structure and content of a webpage.
- **CSS** specifies the layout and visible appearance.
- **JavaScrip**t describes the dynamic behaviors and actions of a webpage.

## Lesson 2

## Lesson 3: HTML?

| Container  | Discription                                                                                              |
| ---------- | -------------------------------------------------------------------------------------------------------- |
| \<header>  | Container for introductory content                                                                       |
| \<footer>  | Container for content descriptive information about the webpage like author, copyright, or date modified |
| \<address> | Container for person's or organization's contact information                                             |
| \<main>    | Container for the document's primary content                                                             |
| \<section> | Container for distinct parts of a document, such as a chapter                                            |
| \<article> | Container for self-contained content that can be reused independently, such as a news article            |
| \<nav>     | Container for content relating to website navigation                                                     |
| \<aside>   | Container for content not directly related to the main topic of a document                               |
| \<div>     | Generic element for creating block containers                                                            |
| \<span>    | Generic element for creating inline containers                                                           |
| \<pre>     | Preformated                                                                                              |

- Block elements fill the width (div, p, table)
- Inline elements fills minimum space (span, a, em) and can only contain inline.

---

### Forms

- action: where to send data
- method: default GET or POST
- For binary date add: add enctype="multipart/form-data" for binary data
- `<form action="https://example.com/apply" method="POST" add enctype="multipart/form-data" for binary data></form>`

---

#### Form widgets

|      Element | attribute      | values         | discription                                                                                                           |
| -----------: | :------------- | :------------- | :-------------------------------------------------------------------------------------------------------------------- |
|    `<input>` |                |                |                                                                                                                       |
|              | type=          |                |                                                                                                                       |
|              |                | text           |                                                                                                                       |
|              |                | submit         |                                                                                                                       |
|              |                | button         | allows text and images                                                                                                |
|              |                | password       | size, maxlength                                                                                                       |
|              |                | checkbox       | boolean can be checked                                                                                                |
|              |                | date           | common attributes, min and max                                                                                        |
|              |                | color          |                                                                                                                       |
|              |                | number         | common attributes, min and max                                                                                        |
|              |                | range          | min, max, value                                                                                                       |
|              |                | url            |                                                                                                                       |
|              |                | tel            |                                                                                                                       |
|              |                | email          |                                                                                                                       |
|              |                | search         |                                                                                                                       |
|              |                | datetime-local |                                                                                                                       |
|              |                | week           |                                                                                                                       |
|              |                | month          |                                                                                                                       |
|              |                | time           |                                                                                                                       |
|              |                | radio          | (name= value= id= ) - same names get grouped together                                                                 |
|              | name=          |                |                                                                                                                       |
|              | id=            |                |                                                                                                                       |
|              | placeholder=   |                |                                                                                                                       |
|              | value=         |                |                                                                                                                       |
| `<textarea>` |                |                |                                                                                                                       |
|              | rows=          |                |                                                                                                                       |
|              | cols=          |                |                                                                                                                       |
|   `<select>` |                |                |                                                                                                                       |
|              | name=          |                |                                                                                                                       |
|              | size=          |                | creates a listbox                                                                                                     |
|              | multipule      |                | select multpules. must be combined with size attribute                                                                |
|   `<option>` |                |                |                                                                                                                       |
|              | value=         |                |                                                                                                                       |
|    **Other** | **Attributes** |                |                                                                                                                       |
|              | maxlength=     |                | Sets the maximum number of input characters.`<input type="password" maxlength="4">`                                   |
|              | minlength=     |                | Sets the minimum number of input characters.`<input type="password" minlength="5">`                                   |
|              | max=           |                | Sets the maximum value that the input can have.`<input type="number" max="212">`                                      |
|              | min=           |                | Sets the minimum value that the input can have.`<input type="date" min="1976-07-04">`                                 |
|              | pattern=       |                | Provides a pattern (called a regular expression) that the input must match.`<input type="text" pattern="[ABC][0-9]">` |
|              | required=      |                | States that the input is required and must not be left empty.`<input type="password" required>`                       |
|              | step=          |                | Sets the amount by which the value can change (default is 1).`<input type="range" step="5">`                          |

- `<fieldset>` groups related widgets with a box

```html
<fieldset>
  <legend>Favorite Sitcom\</legend>
  widgets
</fieldset>

Combo box: <datalist>
<datalist id="sport">
   <option value="Baseball">
   <option value="Basketball">
   <option value="Football">
   <option value="Hockey">
   <option value="Soccer">
</datalist>
```

- fallback: solution if advanced widget are unsupported on client. Common is "polyfill"

---

### Audio and Video

- `<audio>`
  - autoplay
  - controls
  - loop
  - muted
  - `<source src=>`
- `<vidio>`
  - autoplay
  - controls
  - loop
  - muted
  - width=
  - `<source src=>`
- `<iframe>`
  - width=
  - height=
  - src=

| Format                            | File extension | Description                                                                                  |
| --------------------------------- | -------------- | -------------------------------------------------------------------------------------------- |
| **Audio**                         |                |                                                                                              |
| AAC (Advanced Audio Coding)       | .aac           | Designed to be the successor of the MP3 format with better sound quality.                    |
| MP3                               | .mp3           | The sound portion of an MPEG file. Most popular format for music players.                    |
| Ogg Vorbis                        | .ogg           | Open-source audio coding format developed by Xiph.Org Foundation.                            |
| Wave (Waveform Audio File Format) | .wav           | Developed by Microsoft and IBM, mainly for storing uncompressed audio on Windows.            |
| **Video**                         |                |                                                                                              |
| MPEG-4 or MP4                     | .m4a .mp4      | Developed by the Moving Pictures Expert Group. m4a is audio only, but mp4 may contain video. |
| Ogg Theora                        | .ogg .ogv .ogm | Open video compression format developed by Xiph.Org Foundation.                              |
| WebM                              | .webm          | Open media format developed by Mozilla, Opera, Adobe, and Google for the web.                |

---

### HTML guidelines

- use closing tags
- avoid self-closing tags
- use quotes for attribute values
- use double quotes
- use lowercase for all tags and attributes
- Start block elements on new lines
- Indent nested elements consistently
- separate content from presentation and functionality
- use CSS for layout
- Validate HTML

### Example Form

#### TODO Create example with all elements

```html
<form action="https://example.com/apply" method="POST">
   <p>
      <label for="first">First Name:</label>
      <input type="text" name="first" id="first">
   </p>
   <p>
      <label for="last">Last Name:</label>
      <input type="text" name="last" id="last">
   </p>
   <input type="submit">
</form>
```

---

## Lesson 4: Using CSS in HTML

```css
selector {
  property: value;
}
```

- inline style
- embedded stylesheet: \<style>\</style>
- external stylesheet: `<link href="styles.css" rel="stylesheet">`

---

### Selectors

- element
- class: .example
- ID: #example
- pseudo-class a:hover, span.highlight
  - :disabled - Element is disabled.
  - :hover - Mouse is hovering over the element.
  - :empty - Element has no child elements.
  - :lang(language) - Element contains text in a specified language.
  - :nth-child(n) - Element is the parent element's nth child.
- universal *
- multiple ,
- child >
- sibling
  - general ~
  - adjacent +
- attribute
  - exact value [=]
  - whole word [~=]
  - bigins with [^=]

| Pseudo-element | Explanation                                        | CSS example                        |
| -------------- | -------------------------------------------------- | ---------------------------------- |
| ::after        | Add content after the matched element.             | li::after { content: "<" }         |
| ::before       | Add content before the matched element.            | li::before { content: "***" }      |
| ::first-line   | Match the first line of text in a block element.   | p::first-line { color: red }       |
| ::first-letter | Match the first letter of text in a block element. | p::first-letter { font-size:200% } |
| ::selection    | Matches the text selected by user.                 | ::selection { background: yellow } |

### Common Properties

| Property   | Value             | Explanation                                                                                                                               |
| ---------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Color      |                   |                                                                                                                                           |
|            | RGB:  0-255       | rgb(red, green, blue)                                                                                                                     |
|            | hexadecimal       | #000000                                                                                                                                   |
|            | HSL:              | hsl(hue, saturation, lightness)                                                                                                           |
|            | RGBA:             | rgba(red, green, blue, alpha)                                                                                                             |
|            | HSLA:             | hsla(hue, saturation, lightness, alpha)                                                                                                   |
| Background |                   |                                                                                                                                           |
|            | background-color: | RGB, RGBA, HSL, HSLA                                                                                                                      |
|            | background-image: | url('example.png')                                                                                                                        |
|            | background        |                                                                                                                                           |
| float      |                   |                                                                                                                                           |
|            | none              | Element does not float (default value)                                                                                                    |
|            | left              | Element floats to parent container's left side                                                                                            |
|            | right             | Element floats to parent container's right side                                                                                           |
| clear      |                   | moves below previous float                                                                                                                |
|            | none              | Element allowed to float (default value)                                                                                                  |
|            | left              | Stop floating on parent container's left side                                                                                             |
|            | right             | Stop floating on parent container's right side                                                                                            |
|            | both              | Stop floating on both sides                                                                                                               |
| display    |                   |                                                                                                                                           |
|            | inline            | Displays the element as an inline element, like span or a elements.                                                                       |
|            | block             | Displays the element as a block element, like p, h1, or div elements.                                                                     |
|            | none              | Hides the element from being displayed, like style elements.                                                                              |
|            | inline-block      | Displays the contents of the element as a block element, but formats the element as an inline element.                                    |
|            | list-item         | Displays the contents of the element as a list item element.                                                                              |
| font       |                   |                                                                                                                                           |
|            | font-family       | specifies the font family, such as "Times New Roman" or serif.                                                                            |
|            | font-size         | changes the font size, such as 120%, small, or 12px.                                                                                      |
|            | font-weight       | specifies the font weight, such as normal or bold.                                                                                        |
|            | font-style        | changes the text style, such as normal, italic, or oblique.                                                                               |
|            | font-variant      | specifies the variant of the text, such as normal or small-caps.                                                                          |
|            | font              | is shorthand for setting several font properties at the same time. Ex: font: italic 12pt Georgia, serif;                                  |
|            |                   | (Good practice is to start the list with the intended font and end with a generic family. Ex: font-family: Arial, Helvetica, sans-serif;) |

| Generic family | Distinguishing features                                    | Example fonts                                    |
| -------------- | ---------------------------------------------------------- | ------------------------------------------------ |
| Serif          | "Embellishments" like finishing strokes or flare ends      | Garamond Georgia Times New Roman                 |
| Sans-Serif     | Plain stroke ends                                          | Arial Helvetica Verdana                          |
| Cursive        | Cursive or calligraphy characteristics like joined strokes | Brush Script MT Comic Sans MS Lucida Handwriting |
| Fantasy        | Decorative                                                 | Impact Luminari                                  |
| Monospace      | Constant width for letters, punctuation, and space         | Consolas Courier New                             |

### Absolute size

A size that is fixed and independent of other CSS sizes

- cm - centimeters
- mm - millimeters
- in - inches
- px - pixels (1px = 1/96in)
- pt - points (1pt = 1/72in)
- pc - pica (1pc = 12pt)

### Relative size

A size that is relative to another size

- em - Relative to the element's font size. Ex: 2em = 2 × current font size.
- rem - Relative to the root element's font size. Ex: 1.5rem = 1.5 × \<html> element's font size.
- vw - 1% of the viewport's width. Ex: 10vw = 10% of browser's width.
- vh - 1% of the viewport's height. Ex: 5vh = 5% of browser's height.
- % - Percentage of the element's font size. Ex: 120% = 20% larger than the current font size.

### Text properties

Many CSS properties control how text is displayed. Some common CSS text properties include:

- The text-align property changes the horizontal alignment of text for an element. Possible values are: left, right, center, and justify.
- The text-decoration property can add or remove text decorations like underlining or a line-through. Possible values are: overline, line-through, underline, and none.
- The text-transform property converts letters to UPPERCASE, lowercase, or Capitalizes Initial Letters. Possible values are: uppercase, lowercase, and capitalize.
- The text-indent property specifies the first line's indentation amount.

Alignment

- text-align: left
- text-align: right
- text-align: center
- text-align: justify

### CSS variables

```css
:root { selector has a globle scope
--my-example: red; }
// accessed with var(--my-example);
```

### Box model components

- Content: The innermost box contains the content of the element, such as text and images.
- Padding: The padding box contains the content box and adds a transparent area around the content.
- Border: The border box contains the padded content and adds an optionally colored area around the padding.
- Margin: The margin box contains all three boxes and adds a transparent area around the border.

#### box sizing

- One value - Specifies uniform thickness around the box's four sides. Ex: margin: 20px; specifies 20px margin thickness around the box.
- Two values - Specifies top and bottom, right and left thickness. Ex: margin: 10px 20px; specifies 10px top and bottom margins and 20px right and left margins.
- Three values - Specifies top, right and left, and bottom thickness. Ex: margin: 10px 30px 20px; specifies 10px top margin, 30px right and left margins, and 20px bottom margin.
- Four values - Specifies top, right, bottom, and left thickness. Ex: margin: 10px 30px 20px 40px; specifies 10px top margin, 30px right margin, 20px bottom margin, and 40px left margin.

### Contect width and height

#### Border styles

- The border-width property specifies the border's width. Ex: border-width: 5px; specifies a border that is 5px thick.
- The border-style property specifies the border's style. Ex: border-style: dashed; specifies a border that is dashed.
- The border-color property specifies the border's color. Ex: border-color: green; specifies a border that is green.
- solid, dashed, dotted, none, double, grove, ridge, inset, outset

dl / dt / dd
section, article, nav, aside, header, footer, main { display: block;}
global attributes
ARIA, roles

## Lesson 5: JavaScript

### Syntax and variables

ECMAScript led to JavaScript
interpreter (JavaScript engines), JIT compliations.

- variable: named container
- variable declaration: declares new variable with keyword "let"
- assignment: give variable a value
- initializing: assigning value with variable declaration
- identifier: name created for an item liek a variabled
- constant: initialized avariable that cannot change (const)

### Common JavaScript data types

| Data type | Description                                                    | Example                                                             |
| --------- | -------------------------------------------------------------- | ------------------------------------------------------------------- |
| string    | Group of characters delimited with 'single' or "double" quotes | let name = "Naya"; let quote = 'He asked, "Shall we play a game?"'; |
| number    | Numbers with or without decimal places                         | let highScore = 950; let pi = 3.14;                                 |
| boolean   | true or false                                                  | let hungry = true; let thirsty = false;                             |
| array     | List of items                                                  | let teams = ["Broncos", "Cowboys", "49ers"];                        |
| object    | Collection of property and value pairs                         | let movie = { title:"Sing", rating:"PG" };                          |
| undefined | Variable that has not been assigned a value                    | let message;                                                        |
| null      | Intentionally absent of any object value                       | let book = null;                                                    |

Comment

- \// single line
- \/*multi-line*/

Input and output

- prompt()
- console.log()
- **parselnt() & parseFloat():** Converts strings into numbers

### If Statement

if (condition) {the execute group of statements;}
if (condition) {} else{}
if (condition) {} else if (condition) {} else {}

### Operators

|   Arithmetic   | Name / Description                    | Example                                |
| :------------: | ------------------------------------- | -------------------------------------- |
|       +        | Add                                   | x = 3 // x = 1 + 2;                    |
|       -        | Subtract                              | x = 1 // x = 2 - 1;                    |
|       *        | Multiply                              | x = 6 // x = 2 * 3;                    |
|       /        | Divide                                | x = 0.5 // x = 1 / 2;                  |
|       %        | Modulus (remainder)                   | x = 0 // x = 4 % 2;                    |
|       **       | Exponentiation                        | x = 2*2* 2 = 8 // x = 2 ** 3;          |
|       ++       | Increment                             | Same as x = x + 1 // x++;              |
|       --       | Decrement                             | Same as x = x - 1 // x--;              |
| **Assignment** |                                       |                                        |
|       +=       | Add to                                | Same as x = x + 2 // x += 2;           |
|       -=       | Subtract from                         | Same as x = x - 2 // x -= 2;           |
|       *=       | Multiply by                           | Same as x = x*3 // x*= 3;              |
|       /=       | Divide by                             | Same as x = x / 3 // x /= 3;           |
|       %=       | Mod by                                | Same as x = x % 4 // x %= 4;           |
| **Comparison** |                                       |                                        |
|       ==       | Equality                              | 2 == 2 // true "bat" == "bat" (true)   |
|       !=       | Inequality                            | 2 != 3 (true) // "bat" != "zoo" (true) |
|      ===       | Identity                              | 2 === 2 // true"2" === 2  // false     |
|      !==       | Non-identity                          | 2 !== 2 // false"2" !== 2  // true     |
|       <        | Less than                             | 2 < 3 // true"bat" < "zoo" // true     |
|       <=       | Less than or equal                    | 2 <= 3 // true "bat" <= "bat" // true  |
|       >        | Greater than                          | 3 > 2  // true "zoo" > "bat" // true   |
|       >=       | Greater than or equal                 | 3 >= 2 // true "zoo" >= "zoo" // true  |
|      ===       | strict equality                       |                                        |
|  **Logical**   |                                       |                                        |
|       &&       | And // True if both sides are true    | (1 < 2 && 2 < 3)  // true              |
|      \|\|      | Or // True if either side is true     | (1 < 2\|\| 2 < 0) // true              |
|       !        | Not // True if expression is not true | !(2 == 2)  // false                    |

---

| Truthy values    | Description                                 |
| ---------------- | ------------------------------------------- |
| if (32)          | Non-zero number                             |
| if ("cat")       | Non-empty string                            |
| if (myObject)    | Object variable                             |
| if (myArray)     | Array variable                              |
| **Fasly values** |                                             |
| if (0)           | Zero                                        |
| if ("")          | Empty string                                |
| if (NaN)         | Not a number                                |
| if (undefined)   | Variable that has not been assigned a value |
| if (null)        | No object value                             |

### Conditional (ternary) operator

condition ? expression1 : expression2 // if condition true:false

### switch statement

```js
switch (expression) {
   case value1:
      // Statements executed when expression's value matches value1
      break;   // optional
   case value2:
      // Statements executed when expression's value matches value2
      break;   // optional

   // ...

   default:
      // Statements executed when no cases match
}
```

### while loop

```js
while (condition) { // continues until condition is false
   body
}
```

### do-while loop

```js
do {
   body // executes body before checking condition (runs at least once)
} while (condition);
```

### for loop

```js
for (initialization; condition; finalExpression) {
   body
}
```

#### break and continue

```js
for (let c = 1; c <= 5; c++) {
   if (c == 4) {
      break;   // Leave the loop
   }
   console.log(c);   // 1 2 3 (missing 4 and 5)
}

for (let c = 1; c <= 5; c++) {
   if (c == 4) {
      continue;   // Iterate again immediately
   }
   console.log(c);   // 1 2 3 (missing 4) 5
}
```

### function declaration

```js
function functionName(parameter1, parameter2, ...) {
   // Statements to execute when function is called

}

// example:
function displaySum(x, y, z) {
   let sum = x + y + z;
   console.log(sum);
}

console.log("About to call function");
displaySum(2, 5, 3);
console.log("Returned from function");

```

#### Function expressions and anonymous functions

```js
// Function name is omitted
let displaySum = function(x, y, z) {
   console.log(x + y + z);
}

// Function call
displaySum(2, 5, 3);

// cannot be called until the variable is assigned
```

#### Arrow functions

```js
// Arrow function declaration that returns a single expression.
(parameter1, parameter2, ...) => expression

//Arrow function with multiple statements.
(parameter1, parameter2, ...) => { statements; }
```

### var and scope

var is another way to declare a variable (var x = 6;)scope is the context a variable can be accessed.

- **local varialble**: declared inside a function, only that function has access.
- **global variable**: declared outside a function, all functions have access.
- **var** declared inside a fuction has **function scope**: accessable within function.
- **let** declared inside a fuction has **block scope**: accessable only within braces.

global object: store global variables, functions and properties.
JS in web browser typically assigns to a gloabal window object\

### Array

- ordered collection of values (**elements**), stored in a numeric location (**index**)

```js
let arrayName = [];
element01 = 1;
element02 = 2;
element03 = 3;
//or 
let arrayName = ["element01", "element03", "element03"];
```

#### Adding and removing elements

| Method                                              | Description                                                                                   |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| push(value)                                         | Adds a value to the end of the array                                                          |
| pop()                                               | Removes the last array element and returns the element                                        |
| unshift(value)                                      | Adds a value to the beginning of the array                                                    |
| shift()                                             | Removes the first array element and returns the element                                       |
| splice(startingIndex, numElemToDelete, valuesToAdd) | Adds or removes elements from anywhere in the array and returns the deleted elements (if any) |

#### looping through an array

##### arrayName.length

```js
let groceries = ["bread", "milk", "peanut butter"];

// Display all elements in groceries array
for (i = 0; i < groceries.length; i++) {
   console.log(i + " - " + groceries[i]);
}
```

##### for-of loop

- a simplified for loop that loops through an entire array

```js
let groceries = ["bread", "milk", "peanut butter"];

// Display all elements in groceries array
for (let item of groceries) {
   console.log(item);
```

##### forEach()

```js
array.forEach(function(currentValue, index, arr), thisValue)
```

|              |                                                                                |
| ------------ | ------------------------------------------------------------------------------ |
| function()   | Required.A function to run for each array element.                             |
| currentValue | Required. The value of the current element.                                    |
| index        | Optional. The index of the current element.                                    |
| arr          | Optional. The array of the current element.                                    |
| thisValue    | Optional. Default undefined. A value passed to the function as its this value. |

```js
let groceries = ["bread", "milk", "peanut butter"];

// Display all elements in groceries array
groceries.forEach(function(item, index)) {
   console.log(index + " - " + item);
};
```

#### Searching an Array

```js
/*
indexOf() & lastIndexOf()

return the index of the first found value or -1 if the value is not found

1. searchValue - The value to search for 
2. startingPosition - Optional argument that indicates the index at which the search should begin (default is 0 for indexOf() and array.length - 1 for lastIndexOf())
*/

let scores = [80, 92, 75, 64, 88, 92];

s = scores.indexOf(92);         // 1
s = scores.indexOf(92, 2);      // 5
s = scores.indexOf(100);        // -1
s = scores.lastIndexOf(92);     // 5
s = scores.lastIndexOf(92, 4);  // 1
s = scores.lastIndexOf(50);     // -1
```

#### Sortying an array

```js
sort()
sort(function(a, b){
   retunr a - b;
})
```

- sorted as string's Unicode values.
- comparison funcitons can be passed
  - Returns a value < 0 if a should appear before b.
  - Returns a value > 0 if a should appear after b.
  - Returns 0 if the order of a and b does not matter.

```js
// note from lesson 5 video
var value = document.quesrySelector("#idofelement").value;
document.querySelector("#idOfReply").innerHTML = "sample" // innerHTML places value inside the element with the #

// compared to media video
let rent = document.getElementById("rent").value;
output.innerHTML = "The off campus housing is the cheapest option.";
```

## Lesson 6: Arranging Content and Data

### Flexbox

flex container > flex item

#### flex container properties

- flex-direction: row, row-reverse, column, colummn-reverse
- gap:
- justifity-content: flex-start, flex-end, center, space-between, space-around, space-evenly
- flex-wrap: nowrap, wrap, wrap-reverse

#### flex-item properties

- flex-basis: auto, %, length
- flex-grow: proportion space assigned to item (default 0)
- flex-shrink: proportion for items min size (default 1), 0 item should not change when container shrinks
- flex shorthand
  - flex: flex-grow flex-shrink flex-basis; (eg flex: 0 1 auto;)

### Positioning elements

|        |             |
|--------|-------------|
| static | Static positioning is the default positioning.|
| relative | Relative positioning positions the element relative to the element's default position |
| fixed  | Fixed positioning positions the element relative to the viewport in a fixed location |
| absolute | Absolute positioning positions the element relative to the nearest positioned ancestor — The position is based on the nearest positioned ancestor element that uses fixed, absolute, or relative positioning. If no positioned ancestor element exists, the element is positioned relative to the document body. — scrolls with the document unless an ancestor element is using fixed positioning.|

- left:
- top:
- z-index: higher z-index values are placed on top of elements with lower z-index

### Special effects

**text-shadow**: offset-x offset-y blure-radius color;

**box-shadow**: (inset) offset-x offset-y blure-radius spread-radius color;

**border-radius**: x x x x;

- border-top-left-radius
- border-top-right-radius
- border-bottom-left-radius
- border-bottom-right-radius

**border-image**: (border-width needs to be non-zero and a border-style)

- border-image-source - Image URL
- border-image-slice - Image section size
- border-image-repeat - "repeat" to repeat the image section, "round" to repeat the image section but resize the image if needed to fit, or "stretch" to stretch an image section

CSS3 support, vendor prefix for nonstandard css for specific browsers:

- -webkit- for Chrome, Safari, and newer versions of Opera
- -moz- for Firefox
- -ms- for Internet Explorer
- -o- for older versions of Opera

The following CSS specifies a border-image property for WebKit and Opera browsers:

```css
/* border-image property for WebKit and Opera browsers: */
# borderimg {
   -webkit-border-image: url(border.png) 30 round; /*Safari 3.1-5 */
   -o-border-image: url(border.png) 30 round; /* Opera 11-12.1*/
   border-image: url(border.png) 30 round;
}
```

**linear-gradient**((optional direction or angle), color1, color2);\
**repeating-linear-gradient**(red, yellow 10%);\
**radial-gradient**( [optional:circle] color1,color2,...) or (color1 %, color2 %);\
position radial-gradient: (at centerX cernterY, color1 color2);\
**Reach**

- closest-side
- farthest-side
- closest-corner
- farthest-corner

### Styling forms

```css
/* Add a label selector that makes all labels have the same width and margin. Since a label is an inline element, the label's width cannot be changed without making a label an inline-block. Also, right-align the label text to improve the reader's ability to mentally link the label to the input field.  */
label {
   width: 50px;
   display: inline-block;
   text-align: right;
   margin-right: 8px;
}
/* Add a selector that gives the text input, email input, and drop-down menu the same consistent width with some padding to increase the size of the inputs. Also, change the border color and radius to give the inputs a softer look. */
input[type=text], input[type=email], select {
   box-sizing: border-box; /*solution to prevent padding & borders making the element bigger */
   width: 250px;
   padding: 10px;
   border: 1px solid #aaa;
   border-radius: 4px;
}
/* Render the webpage and observe the inputs are equal size and are spaced out.
Add styling to the submit button to create a blue button that looks less like a traditional browser button. Also, change the default mouse cursor to a pointer icon to give the user a visual cue that the button is pressable. */
input[type=submit] {
   width: 200px;
   background-color: #09f;
   color: white;
   padding: 15px;
   margin: 10px 0;
   border: none;
   border-radius: 4px;
   cursor: pointer;
}
/* Render the webpage and observe the Register button is blue and much larger. Moving the mouse over the button changes the pointer icon.
To give the user another visual cue that the button is clickable, darken the button color when the mouse hovers over the button. */
input[type=submit]:hover {
   background-color: #07d;
}
/* Render the webpage and verify the Register button's color gets darker when the mouse hovers on the button.  */
```

Form field labels should be placed uniformly in the same location on a website's web forms. The best places for labels are immediately above or to the left of an input field.

#### Improving text input fields

```css
/* Add an :invalid selector at the end of the CSS stylesheet that sets an invalid input's border to red to indicate an error: */

input:invalid {
   border: 2px solid red;
}

/* Add a :focus selector that applies styles to an input that has the focus, and change the background color to light blue: */

input[type=text]:focus, input[type=email]:focus {
   background-color: lightblue;  
}

/* Add a search icon to the search input by adding a background-image that is positioned with background-position. Set background-repeat:no-repeat so the background image only displays once: */

input[type=search] {
   float: right;
   background-image: url("https://resources.zybooks.com/WebProgramming/searchiconv1.png");  
   background-position: 5px 5px; 
   background-repeat: no-repeat;
   padding-left: 40px;
}

```

#### Styling radio buttons and checkboxes

appearance: none; to hide the default widget then create custom one\
::before pseudo-element selector and content property are used to insert content before the label's content

```css
body {
   font-family: Arial;  
}

input[type=radio] + label {
   cursor: pointer;
   font-size: 1.3em;
}

input[type=radio] { 
   appearance: none;
   margin: 0;
}

input[type=radio] + label::before {
   content: "\00a0";   /* Non-breaking space */
   border-radius: 10px;
   display: inline-block; 
   width: 16px;
   height: 16px;  
   text-align: center;
   line-height: 1em;
   font-size: 0.8em; 
   margin-right: 10px;
   border: 0.125em solid white;   /* Push focus shadow away */
   background-color: #aaa;
}

input[type=radio]:checked + label::before {
   content: "\2022";
   color: #fff;
   background: green;
}

input[type=radio]:focus + label::before {
   box-shadow: 0 0 0 1px gray;
}

fieldset {
   border-radius: 10px;
   margin-bottom: 15px;
}
/* Add a rule that adds a pointer cursor to the checkboxes' labels: */

input[type=checkbox] + label {
   cursor: pointer;
   font-size: 1.3em;
}

/* Add a rule that hides the checkboxes: */

input[type=checkbox] {
   appearance: none;
   margin: 0;
}

/* Add a rule that adds a gray square in front of the checkbox labels: */

input[type=checkbox] + label::before {
   content: "\00a0";   /* Non-breaking space */
   display: inline-block; 
   width: 16px;
   height: 16px;
   text-align: center;
   line-height: 1em;
   font-size: 0.8em; 
   margin-right: 10px;
   border: 0.125em solid white;   /* Push focus shadow away */
   background-color: #aaa;
}

/* Add a rule to display a white checkmark with green background when a checkbox is checked: */

input[type=checkbox]:checked + label::before {
   content: "\2713";  /* Checkmark */
   color: white;
   background: green;      
}

/* Add a rule to display a gray border around the checkbox that has the focus: */

input[type=checkbox]:focus + label::before {
   box-shadow: 0 0 0 1px gray;
}

```

### Sass

CSS preprocessor \
others: Less and Stylus \
seems worthless

### Advertisement example

animation-*

```css
#advertisement {
   animation-name: lowerAd;
   animation-duration: 1s;
   animation-delay: 2s;
   animation-fill-mode: forwards;      
   position: fixed;
   right: 30px;
   top: -80px;
   width: 100px;
   background: linear-gradient(lightgreen, white);
   box-shadow: 5px 5px;
   padding: 10px;
   border-radius: 4px; 
   transition: all 200ms ease-in-out; 
}

#advertisement:hover {
   transform: scale(1.2, 1.2);
}
```

#### Grid templete example

```css
.review {
   display: grid;
   grid-template-columns: 130px auto;
   grid-template-areas: 
      "name details"
      "date details"
      "rating details";
   border-radius: 5px;
   background: white;
   padding: 8px 8px;
   margin: 10px 0;   
   font-size: smaller;
}
```

## Lesson 7: Responsive and Mobile-First Web Design

### zybooks 9

Separate website

Dynamic serving

Responsive web design

User-Agent request header
Table 9.1.1 exmple user agent strings for mobile browsers

Responsive web design (RWD)

1. Elements are laid out on fluid, proportion-based grids that use relative units like percentages instead of absolute units like pixels.
2. Images are sized with relative units to adapt to various screen sizes.
3. CSS media queries apply different CSS styles depending on the browser's width.

#### Mobile development tools

Device pixel ratio (DPR)
logical pixel, device-independent pixel (DIP)

#### Viewport

Common viewport meta element properties:

- width - The viewport width, which is typically set to device-width, the device's screen width.
- initial-scale - The initial zoom level, which is typically set to 1 so the webpage is initially zoomed in at 100%.
- user-scalable - A boolean value that, when set to no, prevents the user from zooming in and out.

```css
<meta name="viewport" content="user-scalable=yes, width=device-width, initial-scale=1">
```
units - vw vh, 
vmin - whever is smaller, vmax - whichever is larger

overflow: auto;

#### Media queries

Graceful degradation - design for desktop first
Progressive enhancement - mobile first

media type - a device category ex.all, print and screen
media feature characteristic, ex. aspect-ratio, height, orientation

inside \<link> or @media inside \<style>

breakpoints

```css
@media not|only mediatype and (mediafeature and|or|not mediafeature) {
  CSS-Code;
}

```

#### Responsive images

Scalable Vector Graphics (SVG) image 


```html
<!-- <svg> can define img -->
<!-- Resize the browser width to see the images grow or shrink -->
<img src="fox.svg" alt="Fox" style="width:10vw">

<!-- Circle with checkmark inside -->
<svg viewBox="15 15 70 70" style="width:10vw">
   <circle cx="50" cy="50" r="30" stroke="orange" stroke-width="4" fill="lightblue" />
   <path d="M60 36l-15 15-7-7-5 5 12 12 20-20z" fill="green"></path>
</svg>
```
```css
/* srcset attribute - defines which image should be display for each DPR */
<img src="dog400.jpg"
   /* size attribute */
     sizes="(min-width: 600px) 25vw, 
            (min-width: 400px) 50vw, 
            100vw"
     srcset="dog200.jpg 200w, 
             dog400.jpg 400w,
             dog800.jpg 800w">
```

##### picture element

art direction
use different imgs that have appropriate composition for the screen size.

```html
<picture>
  <source media="(min-width: 600px)" 
     srcset="dog-wide.jpg,
             dog-wide@1.5x.jpg 1.5x,  
             dog-wide@2x.jpg 2x">
  <source media="(min-width: 400px)" 
     srcset="dog.jpg,
             dog@1.5x.jpg 1.5x
             dog@2x.jpg 2x">
  <img src="dog-narrow.jpg" 
     srcset="dog-narrow@1.5x.jpg 1.5x,
             dog-narrow@2x.jpg 2x"
     alt="Dog">
</picture>
```

#### Example: Responsive band webpage


