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
  grid-template-rows:; /* list of heights | repeat(5, 20px, 1fr); | auto-fill, auto-fit */
  grid-template-columns:; /* list of width */
  grid-template-areas:;
  grid: /* "area name" row size ... / column sizes */ ;

.positioning {
  grid-row-start:; /* or shorthand grid-row: startline/endline; */
  grid-row-end:;
  grid-column-start:; 
  grid-column-end:;
  /* or */
  grid-area:;
  /* order:; property can be used as well as z-index if items are stacked */
}

.implicitBehavior {
  /* provide sizes for auto generated tracks */
  grid-auto-rows:;
  grid-auto-columns:;
}

.DirectionSpacing {
  grid-auto-flow:;
  grid-row-gap:;
  grid-column-gap:;
  grid-gap: /*row/colum:*/ ;

  justify-self:;
  align-self:;
  justify-items:;
  align-items:;
  justify-content:;
  align-content:;
}

```

Units

- fr
- auto
- min-content, max-content
- minmax()
- fit-content()

Grid Container Properties
  display: grid | inline-grid
  grid
    grid-template
      grid-template-rows
      grid-template-columns
      grid-template-areas
    grid-auto-rows
    grid-auto-columns
    grid-auto-flow
  grid-gap
    grid-row-gap
    grid-column-gap
  justify-items
  align-items
  justify-content
  align-content

Grid Item Properties
  grid-column
    grid-column-start
    grid-column-end
  grid-row
    grid-row-start
    grid-row-end
  grid-area
  justify-self
  align-self
  order (not part of Grid Module)
  z-index (not part of Grid Module)

