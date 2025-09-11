# IST250 Notes <!-- omit in toc -->

- [Lesson 1](#lesson-1)
- [Lesson 2](#lesson-2)
- [Lesson 3](#lesson-3)
  - [Forms](#forms)
  - [Form widgets](#form-widgets)
  - [Audio and Video](#audio-and-video)
  - [`<script>` and `<style>`](#script-and-style)
  - [HTML guidelines](#html-guidelines)
  - [Example Form](#example-form)
    - [TODO Create example with all elements](#todo-create-example-with-all-elements)
- [Lesson 4: Using CSS in HTML](#lesson-4-using-css-in-html)
  - [Selectors](#selectors)
  - [Color property](#color-property)

## Lesson 1

## Lesson 2

## Lesson 3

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

***

### Forms

- action: where to send data
- method: default GET or POST
- For binary date add: add enctype="multipart/form-data" for binary data
- `<form action="https://example.com/apply" method="POST" add enctype="multipart/form-data" for binary data></form>`

***

### Form widgets

|      Element | attribute      | values         | discription                                                                                                             |
| -----------: | :------------- | :------------- | :---------------------------------------------------------------------------------------------------------------------- |
|    `<input>` |                |                |                                                                                                                         |
|              | type=          |                |                                                                                                                         |
|              |                | text           |                                                                                                                         |
|              |                | submit         |                                                                                                                         |
|              |                | button         | allows text and images                                                                                                  |
|              |                | password       | size, maxlength                                                                                                         |
|              |                | checkbox       | boolean can be checked                                                                                                  |
|              |                | date           | common attributes, min and max                                                                                          |
|              |                | color          |                                                                                                                         |
|              |                | number         | common attributes, min and max                                                                                          |
|              |                | range          | min, max, value                                                                                                         |
|              |                | url            |                                                                                                                         |
|              |                | tel            |                                                                                                                         |
|              |                | email          |                                                                                                                         |
|              |                | search         |                                                                                                                         |
|              |                | datetime-local |                                                                                                                         |
|              |                | week           |                                                                                                                         |
|              |                | month          |                                                                                                                         |
|              |                | time           |                                                                                                                         |
|              |                | radio          | (name= value= id= ) - same names get grouped together                                                                   |
|              | name=          |                |                                                                                                                         |
|              | id=            |                |                                                                                                                         |
|              | placeholder=   |                |                                                                                                                         |
|              | value=         |                |                                                                                                                         |
| `<textarea>` |                |                |                                                                                                                         |
|              | rows=          |                |                                                                                                                         |
|              | cols=          |                |                                                                                                                         |
|   `<select>` |                |                |                                                                                                                         |
|              | name=          |                |                                                                                                                         |
|              | size=          |                | creates a listbox                                                                                                       |
|              | multipule      |                | select multpules. must be combined with size attribute                                                                  |
|   `<option>` |                |                |                                                                                                                         |
|              | value=         |                |                                                                                                                         |
|    **Other** | **Attributes** |                |                                                                                                                         |
|              | maxlength=     |                | Sets the maximum number of input characters.                                 `<input type="password" maxlength="4">`    |
|              | minlength=     |                | Sets the minimum number of input characters.                                 `<input type="password" minlength="5">`    |
|              | max=           |                | Sets the maximum value that the input can have.                              `<input type="number" max="212">`          |
|              | min=           |                | Sets the minimum value that the input can have.                              `<input type="date" min="1976-07-04">`     |
|              | pattern=       |                | Provides a pattern (called a regular expression) that the input must match.  `<input type="text" pattern="[ABC][0-9]">` |
|              | required=      |                | States that the input is required and must not be left empty.                `<input type="password" required>`         |
|              | step=          |                | Sets the amount by which the value can change (default is 1).                `<input type="range" step="5">`            |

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

- fallback: solution if advanced widget are unsupport on client. Common is "polyfill"

***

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

***

### `<script>` and `<style>`

- `<script>`
  - type= (if other than Javascript)
  - src: (unless containted directly in element)
- `<style>`

### HTML guidelines

- use closing tags
- avoid self-closing tags
- use quotes for attribute values
- use double quotes
- use lowercase for all tags and attributes
- Start block elements on new lines
- Indent nested elements consistently
- separat content from presentation and functionality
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

***

## Lesson 4: Using CSS in HTML

```css
selector {
  property: value;
}
```

- inline style
- embedded stylesheet
- external stylesheet: `<link href="styles.css" rel="stylesheet">`

***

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

### Color property
