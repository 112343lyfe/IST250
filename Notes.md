# IST250 Notes <!-- omit in toc -->

- [Lesson 1](#lesson-1)
- [Lesson 2](#lesson-2)
- [Lesson 3](#lesson-3)
  - [Forms](#forms)
  - [For widgets](#for-widgets)
  - [example form:](#example-form)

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

### Forms

|         |                                                            |
| ------- | ---------------------------------------------------------- |
| \<form> | action="where to send data" method="default GET or POST"   |
|         | \<form action="https: //example .com/apply" method="POST"> |
|         | enctype="multipart/form-data" for binary data>             |

- GET shows a visable query string in url (...?first=Rick&last=Deckard)



enctype="multipart/form-data" if binary data, eg image

### Form widgets

- \<input>
  - type: text (textbox), password, submit, button
    - button: allows text and images (img src=)
    - password: size, maxlength
    - checkbox
      - \<input type="checkbox" checked>
      - checked is a boolean attribute. Box is checked
    - Date picker "date"
      - common attributes, min and max
    - Color picker: "color"
    - Number input: "number" (common min and max)
    - Range input: "range" (min, max, value)
    - Specific data types
      - "url"
      - "tel"
      - "email"
      - "search"
    - datetime-local
    - week
    - month
    - time
    
  - name
  - id
  - placeholder
  - value
- \<textarea>
  - rows
  - cols
- 
- Radio button
  - \<input type="radio" name="restaurants" value="Subway" id="sub">
  - groups same name attribute together.
- Drop-down menu
  - \<select name="sport">\</select>
  - \<option value="football">Football\</option>
  - List box: add attribute size= to select
  - mutilpule attribute allows selecting more than one option

fallback
  - polyfill
 
``` html
Fieldset: groups related widgets with a box.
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

```
Attribute 	Description 	Example
maxlength 	Sets the maximum number of input characters. 	

<!-- Only 4 chars max can be entered -->
<input type="password" maxlength="4">

minlength 	Sets the minimum number of input characters. 	

<!-- At least 5 chars must be entered -->
<input type="password" minlength="5">

max 	Sets the maximum value that the input can have. 	

<!-- Number may not exceed 212 -->
<input type="number" max="212">

min 	Sets the minimum value that the input can have. 	

<!-- May not be earlier than July 4, 1976 -->
<input type="date" min="1976-07-04">

pattern 	Provides a pattern (called a regular expression) that the input must match. 	

<!-- Value must be A, B, or C followed by single digit -->
<input type="text" pattern="[ABC][0-9]">

required 	States that the input is required and must not be left empty. 	

<!-- At least one character must be entered -->
<input type="password" required>

step 	Sets the amount by which the value can change (default is 1). 	

<!-- Number is changed by multiples of 5 -->
<input type="range" step="5">
```



### example form:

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
### Audio and Video

\<audio> \<source src=
- autoplay
- controls
- loop
- muted

Format 	File extension 	Description
AAC (Advanced Audio Coding) 	.aac 	Designed to be the successor of the MP3 format with better sound quality.
MP3 	.mp3 	The sound portion of an MPEG file. Most popular format for music players.
Ogg Vorbis 	.ogg 	Open-source audio coding format developed by Xiph.Org Foundation.
Wave (Waveform Audio File Format) 	.wav 	Developed by Microsoft and IBM, mainly for storing uncompressed audio on Windows.

### Video

\<audio> \<source src=
- autoplay
- controls
- loop
- muted
- width

Format 	File extension 	Description
MPEG-4 or MP4 	.m4a
.mp4 	Developed by the Moving Pictures Expert Group. m4a is audio only, but mp4 may contain video.
Ogg Theora 	.ogg
.ogv
.ogm 	Open video compression format developed by Xiph.Org Foundation.
WebM 	.webm 	Open media format developed by Mozilla, Opera, Adobe, and Google for the web.

\<iframe>
```
<p>Watch this funny video!</p>

<iframe width="460" height="250" src="https://www.youtube.com/embed/g4hvUvBmoaA?rel=0&autoplay=1">
</iframe>
allow="autoplay" is needed sometimes depending on browsers
```
### \<script> and \<style>
\<script>
- type: if other than Javascript
- src: unless containted directly in element
\<style>

### HTML guidelines

use closing tags
avoid self-closing tags
use quotes for attribute values
use double quotes
use lowercase for all tags and attributes
Start block elements on new lines
Indent nested elements consistently
separat content from presentation and functionality
use CSS for layout
Validate HTML


