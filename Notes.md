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
 
``` html
Fieldset: groups related widgets with a box.
<fieldset>
  <legend>Favorite Sitcom\</legend>
  widgets
</fieldset>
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
