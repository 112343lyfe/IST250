# My Working Notes

```css
 /*solution to prevent padding & borders making the element bigger */
box-sizing: border-box;

/* solution for img float not staying within container */
.clearfix::after {
  content: "";
  clear: both;
  display: table;
}

.centers element {
margin-left: auto;
margin-right: auto;
}

different ways to hide {
  width: 0px;
  display: none;
  /* or */
  visibility: hidden;
}

```

## Flex

```css
.flexbox {
  display: flex;
  flex-direction:;
  flex-wrap:;
  flex-flow:;
  justify-content:; /* main axis alignment */
  align-items:; /* cross axis alignment (to show effects, must set height*/
  align-content:; /* how multipule wrap lines are spread */
}
.flexitem {
  align-self:;
  flex: flex-grow flex-shrink flex-basis;
  /* shortcut flex values
  flex: intial; = 0 1 auto
  flex: auto; = 1 1 auto
  flex: none; = 0 0 auto
  flex: integer; = integer 1 0px (absolute flex, integer is a ratio)
  */
  order:; /* simalar to z-index */
}
```

## Grid

```css
.gridContainer {
  display: grid; /* inline-grid */
  grid-template-rows:; /* list of heights | repeat(5, 20px, 1fr); can be used */
  grid-template-columns:; /* list of width */

}

```

Units

- fr
- auto
- min-content, max-content
- minmax()
- fit-content()
