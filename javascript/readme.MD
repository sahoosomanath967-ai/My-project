Syllabus of your training:-

1.HTML(Structuring the website)
2.CSS(Styling the web pages)
    -Bootstrap(light weight framework)
    -Tailwind
3.Java Script(For building logics or function)
    -React js(library of javascript)
    -Next js(Framework of React JS)

Backend Part:
4.Node JS(Framework)
    -Express JS
Database part:
5.MongoDB
    -Mongoose(framework)

API Integration and security:
6.restful API Integration
7.Authentication and Authorization

Artificial Intelligence:
8.Basic LLM's Model(Large Language Model)
9.Prompt Engineering
10.Chatgpt/OpenAI/Gemini etc..
11.AI Chatbot

Deployment & Devops Part:
12.Hosting in Vercal,render like cloud platform
13.use Docker / AWS for deployment and pipeline

Capstone Project:
14.build end to end MERN Stack project
15.AI Integration with MERN

--------------------**---------------------**--------------------**-----------------------**--------
----------------------------------------------------------------------------------------------------


* HTML(HYPER TEXT MARKUP LANGUAGE):-
---------**---------*---------**---------
-HTML stands for Hyper Text Markup Language.
-It is used for structuring the websites.
-HTML is the skeleton structure of a website,so we called it as markup language and also it builts on tags. 
-All the HTML written through tag lines.
-The main component/element/tag of HTML is <html>.
 Head:
 ---------
 -In head tag,we have some tag like <title> and some meta elements.
 -<title> tag contain our website title in the title bar.
 -meta elements helps us to create responsive with screen size.
 -We also attatched some external style sheet link in that head tag.
 Body:
 --------
 - Body contain all the page structure of a webpage.
 -we can design and development all the things in that body part.
 Heading:
 ---------
 -Heading is a major element in our HTML page.
 -There are 6 types of header are h1,h2,h3,h4,h5,and h6.
 - <h1> is the bigger heading and <h6> is the smaller heading.
 Paragraph:
 -----------
 -paragraph plays a major role to describe our data or information briefly.
 -It is denoted by a element <p>.
 Break tag:-
 -------------
 -It is used to break the line and creating a new line.
 -It is denoted by by <br>.
 -It is a single tag.
 Horizontal(hr) tag:
 ---------------------
 -It is used for a creating a horizontal line.
 -It is denoted by <hr>.
 -It is also a single tag.
 Image tag:
 -----------
 -When we put an image in our website ,we just need a <img> tag for put our image.
 -<img> also a single tag.
 -In that <img> tag we have some elements to configure our image in a right direction ,so we need some attributes.
 -attributes mean it's an behaviour of an HTML element.
 -In <img> tag we have some sttributes like-
  ->src (image source like image link)
  -> alt (alternate of the image like we can put image name)
  ->height(image height)
  ->width(image width)
 Anchor tag:
 -------------
 - It is used to attatch some outside links in our webpages.
 -Anchor tag contain two attributes
             ->href(hyper reference a point or page to another page)
             ->target(it means how we can open that link,it has two values:
                                                          ->_self(it opens that link in our own website itself.)
                                                          ->_blank(it will open that link by creating a new tab))
 -It is denoted by <a>.
HTML Formating:
-----------------
-To format our text in a proper way there are 10 types of formating are present.
     * <b> -> bold the text
     * <i> -> italic the text
     * <em> ->emphasize the text
     * <small> ->smaller the text
     * <ins> ->inserted the text
     * <del> ->delete the text
     * <mark> ->mark the text
     * <strong> ->stronger the text
     * <sup> ->superscript the text
     * <sub> ->subscript the text
HTML Table:-
--------------
    -As we draw a normal table to maintain our data HTML provides a table like structure.
    -<table> is the main tag of HTML table.
    -inside HTML table we have
       *<tr> : table row
       *<td> : table data
       *<th> : table heading
       EX:-sl no.   name   salary
             1     prangya  20000
             2     payal    30000
             3     seema    40000
             4     ipsita   100000
HTML List:
------------
-As our day to day life,when we store some data inside a proper format that we called our list of data.
-HTML also provides a list to store some data inside it.
-In HTML two types of Lists are there:-
       * Unordered List:-(In this list when we store that data in a un-organized form that called our Unordered List & it is denoted by <ul>. Inside <ul> tag we have <li> tag(li -> list item).We can use 'style' for bulleting the lists.).
       * Ordered List:-(When we store that data in a organized form that called ordered list & it is denoted by <ol>. Inside <ol> tag we have <li> tag.(<li>->list item).We can use 'type' to serial the lists.).
    EX:-My favourite Skills are:-(ul)
           -HTML
           -CSS
           -JS
           -Scipy
           -Pytorch
           -Django
        My favourite hobbies are:-(ol)
           -Dancing
           -singing
           -Listening Music

Block level element & inline element:
-------------------------------------
    Block level element:-
        -A block level element always starts on a new line , and the browser automatically add some space before and after the element.
        -A block level element always takes up the full width available.
        EX:-<div>,<p>,<main>,<form>,<section> etc.
    Inline element:-
        -An inline element does not start on a new line.
        -An inline element only takes up as much width as necessary.
        EX:-<span>,<label>,<button>,<sup>,<sub>,<br> etc.

Form in HTML:-
---------------
 -An HTML form is used to collect some user inputs for the data storage purpose.
 -<form> tag is the main tag  of HTML form.
 -Inside <form> tag we have lavel and input tag for take the user input.
 -There are some input tags like:-
        1.<input type="text">
        2.<input type="button">
        3.<input type="checkbox">
        4.<input type="color">
        5.<input type="date">
        6.<input type="email">
        7.<input type="file">
        8.<input type="hidden">
        9.<input type="image">
        10.<input type="month">
        11.<input type="number">
        12.<input type="password">
        13.<input type="radio">
        14.<input type="range">
        15.<input type="search">
        16.<input type="submit">
        17.<input type="time">
        18.<input type="url">
        19.<input type="week">
        20.<input type="tel">

CSS(Cascading Style Sheet):
-----------------------------
-Basically CSS is used for designing and styling our webpages.
-CSS is not a programming language,it is a Styling language.
-syntax:-
       selector{
        properties: value;
       }
    EX:-
       h1{
        color: red;
       }
      Here h1 is the selector,color is the property and red is the value of that property.
-There are three types of CSS are present like:-
       * Inline CSS
             -We used it inside the tag name.
             -It has the highest priority by compare with other types of CSS.
             -We can put our styling by creating a "style" attribute inside the tag.
       * Internal CSS
             -We used internal CSS inside <head> tag by creating a <style> tag inside it.
             -it is used in many cases for small codebase.
       * External CSS
             -We used it by creating a separate CSS file and link that file in our HTML page.
             -We can link the external CSS file by <link> tag.
             -It is most popularly used because everyone wants to see the clean code so all files have to be separated.

Selector in CSS:-
-------------------
-We used CSS selectors for selecting an external element for the shake of designing.
-There are basically 5 types of selectors:-
       1.ID selector:
           -It is a type of selector that used for unique design.
           -It is denoted by "#".
       2.Class selector
           -It is a type of selector that used for similar design in multiple element.
           -It is denoted by "." .
       3.Group selector
           -It is a type of selector that used for design more than one element by creating a group.
       4.Universal selector
           -It is a type of selector that used for design whole HTML element in a single design.
           -It is denoted by "*".
       5.Element selector
           -It is a type of selector that used for design single single element separately.
-practice Task:-
*create a simple div with an id "box".add some text content inside the div.set it's background color to 'blue'.
ANS::-
<!DOCTYPE html>
<html lang="en">
<head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <title>Introduction</title>
</head>
<body>
   <div id="box" style="background-color: blue;">My name is prangya paramita Lenka</dix>
   </body>
</html>
*create 3 headings with h1,h2 and h3.give them all a class heading and set color of heading to red.
ANS::-
<!DOCTYPE html>
<html lang="en">
<head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <title>Introduction</title>
   <style>
       .heading{
         color: red;
       }
   </style>
</head>
<body>
   <h1 class="heading">My name is prangya paramita Lenka</h1>
   <h2 class="heading"> i am from puri</h2>
   <h3 class="heading">Now i am persuing MCA</h3>
</body>
</html>

Properties in CSS:-
---------------------
1.color: red/blue/green etc..
2.background-color: red/green/blue etc..
3.text-align: left/right/centre
4.text-decoration: underline/overline/line-through
5.font-weight: normal/bold/bolder/100/300/900 etc..
6.font-family: italic/san-sarif/roboto/cursive etc..
7.line-height: 1/2/4/5 etc..
8.text-transform: uppercase/lowercase/capitalize etc...

Box Model in css :- 

- Box model is used for properly placed the element in the right direction.
- it is major all the size of that particular element and place them.
- there are 5types of box model are there

1. height
2. width
3. border(border-radius)
4. margin(left,right,top,bottom)
5. padding (left,right,top,buttom)

Display properties in css :-

- we use display property to showcase our element in a proper form to display.
- there are 4 types of display property like..

1. display-inline :-
- display-inline takes only the space required by the element.
2. display-block
- take full space available in width
3. display-inline-block
- similar to display inline but difference is that whwn we apply padding over here.
4. display-none
- to remove element from the document flow. (none-nothing)

Flex-Box in CSS :-
- we can use CSS flex-box to create one dimensional design in a single page.
- flex-box are some properties like ...

1. display: flex
2. flex-direction: row/row-reverse/column/column-reverse
3. justify-content: center/space-between/space-evenly/spacr-around
4. align-item: center/top/buttom
5. flex-wrap: wrap/no wrap

Grid- Layout in CSS :-

- CSS grid layout is a two dimentional layout system for the web.
- A grid is a collection of horizental and vertical lines creating a pattern against which we can line up our design element.
- some imp. properties of grid-layout...

1. display grid;
2. grid-template-column:repeat(4,1fr)/100 200 300;
3. grid-gap: 20px/30px etc..
4. grid-auto-rows: 100px /200px etc...

css units:-

-basically there are multiple units in css but we will discuss some im.units.

1. px(pixel)- fixed

2. % (percentage) - percentage fully depends upon their parent element 

ex.
rakesh- 100 -> 20% -> 20
bikash-1000 -> 20% -> 200

3. vh (viewport & hight) & vw (viewport width) -> it will increase or decrease their size as per the screen size.

4. vmax (viewport maximum) -> if the screen size can be squized to a phone screen so our content can be small so it break that and create a new line of content.

5. em & rem (root units of css)-> we can handel all the tag by a root element/tag so that it would be feasible for our content.

html - semantic tags
css - animation (scale ,skew,rotate ,etc...)& keyframe,position property.

position property in CSS :-

- The position property specify the type of postioning method used for an element.

- There are five type of position property as there ....

1. static - idefault value, it's not change their position.
2. relative - the element is positionrd relative to it's normal position.
3. absolute -  the element is positioned relative to it's ancestores.
4. fixed - the element is postioned relative to the browser window.
5. sticky- the element is positioned based on the user scroll position.

Animation in CSS:-

Animation (transition) :- to change the state of an object

- transition enables you to define the transition between two element.
- some properties are ...

1. transition-property :- property you want to transition (font-size,color,bg color)
2. transition-duration : 2s/3s/4s etc....
3. transition-timing-function: ease-in/ease-out/ease-in-out/linear/steps(4) etc..
4. transition-delay: 2s/3s/4s etc ...

- transition shorthand (property names/duration/timing-function/delay)
    transition: front-size 2s ease-in 5s;


Animation(transform) :-
- it is used to apply 2D & 3D transformation to an element.
1. Transform (Rotate)

- Transform: rotate (45deg/90deg etc...)
- rotate : 45deg;
- rotateX: 45deg;
- rotateY: 45deg;
- rotateZ: 45deg;

2. Transform(scale) ->

- transform: scale(2/3 etc..)
- transform: scale(1,2)
- transform: scaleX(0.5)
- transform: scaleY(0.5)

3. Transform (Skew)

- transform: skew(45deg);
- transform: skewX(45deg);
- transform: skewY(45deg);


rest topic:-


HTML-semantic tags
CSS- key-frames animation

Javascript:-
- javascript is used for building logics of a web page.
- javascript is a high level programming language,used in both client side(frontend) as well as server side(backend).
- javascript comes from echma script so we see the latest version of javascript in terms of echma script.
- the latest version of javascript is ES16.
- Node js is the run-time environment of javascript.

variable in javascript:-

- variable is a container to store some digital data inside it.
- There are 3types of variable are there...
1. var :-

- var is a type of variable which is used for changing the variable in later stage.
- var is used in older browser so now in these days we will don't use the most of cases.

2. let:-

- let is a type of variable which is also used for changing the variable value in later stage.
- let is a block scope/function scope so we have been used let most of the cases.

3. const - constant

Rules for creating the variable name :-

- variable names are case senasative "a" & "A" is different.

- only letters,digits,underscore & special character(only $ & _) is allowed.
(do not use keep white space over here)

- only letter,underscore or special character(only $ & _) should be 1st character only.

- reserved words cannot be a variable name .
ex. for,while,var,let,console

Data types in js :-

- datatype is an attribute associated with a piece of data that tells us a computer system how to interprit it's value.
- in datatype we used "typeof" operator to know,what type of data it is.
- mainly in js there are 2types of data type are there..
1. primitive datatype

- in js there are 7 types of primitive datatype are there...

1. Number - Number are the type of datatype those it contain some numerical values.
2. Boolean - in boolean datatype we got boolean values like true/false. 
3. Undefined - the data is not defined
4. Null - nothing
5. BigInt - big integer value
6. String - sequence of character
7. Symbol- in symbol we got one symbol of more than one value.

2. non-primitive datatype / refrence data type
- refrence datatype are the type of datatype which can hold multiple element in a single frame.
- there are 3types of reference datatype are there...

1. Array
2. Object
3. function

1. Array:- 
      - array is a collection of simil;ar type of data stored in contaigious memory location.
      - array index starts from "0".

      ex. let arr = [34, 78, 90, 65,]
    2. object:-
    - 0bject is a reference datatype where we can store more than one element in a single frame.
    - mainly object are working on (key:value)pair.
    
    3. Function:-
    - function is a block of code that perform specific task.
    - functionnreduce our code complexity, time & space complexity.
    - Syntax :-
    function creation ->
    
    function my_schedule(){
      console.log("i wake up at 5 am")
      console.log("then take a good shower")
      console.log("eat breakfast with a cup of tea")
    }

    function calling ->

    my_schedule()
    my_schedule()




----------------------------------------------------------------------------Date-01/july/26
Operator in JS :-
--------------------.

 - operator are key feature to do some task or operate some task.
 - ex. A+B
 - in the above example A & B are the operands & "+" sign is our operator.

 in javascript, there are 5 types of operator are there....
   1. Arithmetic operator -> (+,-,*,/,%,**)
   2. assignment operator -> (=, +=, -=, *=, /=, %=, **=)
   3. compairsion operator -> ( ==, !==, ===, <, >, <=, >=)
   4. logical operator -> Logical and (&&), Logical OR (||), Logical NOT (!)
   5. Unary operator -> Increament (++), decrement (--)

Conditional statement ->
-------------------------.
 
 - to implement some condition in the code.
 - there are 3 types of conditional statement are there...
  
  1. if-condition:-
  - if condition is true then statement is true.
  - syntax :-
  if(condition){
    statement
  }

  2. if-else-condition :-
   - if condition is true then statement is true otherwise false.
   - syntax :-
   if(condition){
    statement
   }else{
    statement
   }
  3. if-elif condition :-
   - it's check the condition multiple times , where the condition is true, it returns the statement.
   - syntax :-
   if(condition){
    statement
   }else if(condition){
    statement
   }

   Practice task :-
    write a code which give grades to student according to their score...
    1. 90-100(A)
    2. 80-89(B)
    3. 70-79(C)
    4. 60-69(D)
    5. 50-59(E)
    6. 0-49(F- Fail)

 Loops in javascript :-
------------------------.
    - loops are used to execute a piece of code again & again.
    - there are 5 types of loops are there...
  1. For loop
  2. While loop
  3. do-while loop
  4. for-in loop
  5. for-of loop

  1. for loop ->
    - Syntax :-
    for(initialization; condition; updation){
      statement
    }

  ex. we want to print "javascript" 5 times...

  for(let i=1; i<=5; i++){
    console.log(javascript)
  }
Working ->
   i=1 -> javascript
   i=2 -> javascript
   i=3 -> javascript
   i=4 -> javascript
   i=5 -> javascript
   
  2. While loop:->
   - Syntax :-

   initislization;
   while(condition){
    statement;
    updation;
   }

  3. do-while loop:->
  - Syntax :-

  initialization;
  do(
    statment;
    updation;
  ) while(condition)

  4. for-in loop :->
     - it iterates on string & array

  5. for-of loop :-> 
    - it iterates on object.




  -------------------------------------------------------------------------------------------Date-02/july/26

  String in javascript:-
  -----------------------.
  - basicaly string is a sequence of character used to represent text.
  - create a string -> let str = "Web bocket".
  - we calculate the string length -> str.length property.
  - we calcualte the string index -> str[0], str[1], str[2] etc....

String literals :-
------------------.
- it's a way to have embedded expression in string.
- it's denoted by symbol

String interpolstion :-
--------------------------.

- to create string by doing substitution of placeholder.
- ex. -> string text ${expression} string text.

escape symbol in string :-
---------------------------.

1. \n -> new line
2. \t -> new tab

String methods :-
--------------------.

1. str.toUpperCase()
2. str.tiLowerCase()
3. str.trim()
4. str.slice(start, (end-1))
5. str1.conact(str2)
6. str.replace(oldVal, newVal)
7. str.replaceAll(oldVal, newVal)
8. str.charAt(idx)

Array in javascript :-
-----------------------.
- array is a collection of items.
- ex. let arr =["iron man", "bat man", "spyder man"]
- array index starts from "0"
- indexing of array -> arr[0], arr[1] etc...

looping over an array ->
- syntax -> for (let i =0; i < arr.length(); i++){
  statement
}

Methods of array :-
---------------------.
1. push() -> add an element to end of an array
2. pop() -> remove from the end of an array
3. toString() -> convert array to string
4. concat() -> add to or more array / jion multiple array 
5. unshift() -> add an element to the start of an array
6. shift() -> remove an element to the start of an array
7. slice() -> return a pice of the array
8. splice() -> change original array (add, remove, replace)

practice question ->
 1. for a given array with marks of students -> [78,90,54,32,98,25,70]. find the average marks of the student.

 2. for a given array with price of 5 items -> [789,543,590,432,489]. all items have an offer oa 10% off of them. change the array to store final price after applying offer.


Function in javascript :-
--------------------------.

- it is a block of code that perform specific task, can be invoked or called whenever we need.
- ex. (in-build function)

1. console.log("hello") -> in this code .log() is a function
2. "abc".toUpperCase() -> in this code .toUpperCase() is a function
3. [1,2.,3].push(4) -> in this code .push()is a function

- there are two types of function in javascript ..
1. Normal function ->
-> Type A function
\\function creation ->

function function_Name(){
  //do some task
}

\\function calling ->
function_Name()

-> Type B function
\\Function creation ->
function function_Name(parameter_1, parameter_2){
  //do some task
}
\\Function Calling ->
function_Name(arg_1, arg_2)

2. Arrow function
- it is compact way of writing a function.
- it uses map() function to retrive the backend data, filter() function for filterise our data etc....

\\Function creation ->
const function_Name = (param_1, param_2)=>{
  //to do some task
}

\\Function Calling ->
function_name(arg_1, arg_2)

-> Normal Function :-
function sum(a,b){
  return a+b;
}
sum(2,3)

-> arrow function :-
const sum = (a,b)=>{
  return a+b;
}
sum(2,3)

Practice Question :
1. create a function using the "function" keyword that takes a string as an argument & return the number of vowels in that string. (TCS)


------------------------------------------------------------------------------------------Date-03/july/26

Map Method/Function in js :-
-----------------------------.
- create a new array with result of some operation. the value it's callback return are used to form a new array. Normaly we create a new array by calling the function in every array element.
- Map does not change the original array.
- it does not execute the function for empty array.
- Syntax :-
arr.map(callbackFunction (value, index. array))

Filter method/function in js :-
-------------------------------.
- create a new array of element that gives true for a condition/filterization.
- ex. all even array in the given digits.

let newArr = arr.filter((val) =>{
  return val % 2 === 0;
})

For Each loop in array :-
--------------------------.
- arr.forEach(callbackFunction)
- callbackFunction -> it is a function to execute for each element in the array.
- callbackfunction is a function that passed as an argument of another function

Advance JS :-
--------------.
1. DOM
2. Event & Event handling
3. sync & Async code (promise, .then, .catch,, async & await)
4. API handling

DOm in javascript :-
-------------------.
- DOM stands for document object model.
- when a web page is loaded, the browser create a document object model of that page.
- the HTML dom model is construct as a tree like structure.

windows -> document -> HTML -> head -> meat tags & title 
                           -> body -> h1, h2, img etc .....

Why we used DOm in javascript :-
- javascript can change all the HTMl element in the page.
- javascript can create, delete or edit any HTML page directly through DOM.
- javascript can also access CSS styling directly.

Window object :-
- The window object reprersents an open window in a browser.
- it is a browser object & it automatically created by browser.
- it is also a global object with lots of properties & methods.

DOM Manipulation :-
1. selecting with ID -> document.getElementById("myID")
2. selecting with class -> document.getElementsByClassName("myClass")
3. selecting with Tag -> document.getElementByTagName("p")
4. Query Selector -> 
    - document.querySelector("id/class/tag")
    - document.querySelector("id/class/tag")
5. Attributes ->
    - getAttribute(attr,value) -> to get the attribute value
    - setAttribute(attr,value) -> to set the attribute value
6. Insert element ->
    - node.append(ele) -> adds at the end of the node (inside)
    - node.prepend(ele) -> add at the start of the node (inside)
    - node.after(ele) -> adds after the node (outside)
    - node.before(ele) -> adds before the node (outside)
7. Delete element ->
   - node.remove(ele)-> remove the node

Event in javascript :-
- The change in the state of an object is known as event.
- some famous event are....
  1. Mouse events(click, dblclick)
  2. keyboard event (keypress, keyUp, keyDown)
  3. form event (submit)
  4. print event...

--------------------------------------------------------------------------------Dt-6 jul 2026

Event Handling :-
- syntax :-

node.event = () =>{
  // handel here 
}

Event object :-
- it is a special object that has details about the event.
- all event handler hava access to the event objects properties & methods.
- syntax:-

node.event = (e) =>{
  //handel here 
}

- in methods you can get -> e.target, e.type etc.....

practice task :-

Q. create a toggle button that changes the screen to dark mode when clicked & light mode when clicked again.



promise in js :-

 - it is a solution of callback hell.
 - synatx:-

 let promise = new promise((resolve,reject) =>{
  //statement
 })

 - a js promise object can be ->>
 1. pending -> the result is undefined
 2. resolved -> the result is a value(fulfiled)
 3. reject -> the rersult is an error

 - promise.then((res) => {
  //statement
 })
 - promise.catch((err) =>{
  //statement
 })

 Async & Await in js :-
 -async functionj alaways return a promise.
 - syntax :-
 async function myFunc(){
  //statement
 }

 Note :- await pauses the execution of its surrounding async function untill the promise is settled.
 Synchronous :-
- it means the code runs in a particular sequence of instruction give in the program.
- Each instruction waits for the privious instruction to complete it's execution.
ex.
console.log("one")
console.log("two")
console.log("three")

output -> one two three

Asynchronous :-
- Due to synchronous programming , sometimes imp. instruction get blocked due to some privious instruction, which causes a dealy in the UI.
- asychronous code execution allows to execute next instuction immediatelly and doen't block the flow.

 ex.
        console.log("one")
        console.log("two")
        setTimeout(() =>{
            console.log("three")
        }, 4000)//4000 ms = 4 s

        console.log("four")
        console.log("five")

output -> one, two ,four ,five, three

callback in javascript :-

- a callback function which passed as an argument of another function.


callback hel :-

-it's nested callback stacked below one after another forming a pyramid structure.
- this style of programming becomes difficult to understand & manage.

promise in JS :-

- it is a solution of callback hell.
- syntax :-

let promise = new promise ((resolve,reject)=>{
    //statement
})


- a javascript promise object can be ->>


1. pending -> the result is undefined
2. resolved -> the result is a value (fulfilled)
3. reject -> the result is an error

- promise.then((res)=>{
    //statement
})
- promise.catch((err)=>{
    //statement
})


Async & Await in JS :-

- async function always return a promise.
- syntax :-

async function myfunc(){
    //statement
}

note :- await pauses the execution of its surrounding async function until the promise is settled.

<!-- example :-

async (statement 1 )
await ->(statement 2 )
await ->(statement 3 )
await ->(statement 4) -->


API Handing /fetch API :-

-  the fetch API provides an interface for fetching data.
- it uses request & response object.
- the fetch() methods is used to fetch a data.

- syntax :-

let demo=fetch(URL)

//josn => javascripts object notation

status code of Node js :-

- 200 ->ok
- 201 ->create
- 202 ->accepted
- 300 ->multiple choice
- 302 -> found
- 400 -> bad request
- 402 -> payment required
- 404 -> Not found
- 406 -> not accept
- 408 -> request timeout
- 500 -> internal server error
- 502 -> bed gateway
- 504 -> gateway timeout 

Closure in Javascript :-
>>>>>>>>>>>>>.............
- A closure is the combination of a function and it's lexial environment,allowing the function to access variable from it's outer scope even the outer function has finished execution.
Questions ->
1 - Write a function createCounter() that ..
   - initialize private variable count = 0
   - return an object with two methods.
   -> increment()- increase count by 1
   -> getCount()- return current count.
2 - write a function createMessage(msg) that return another function,when the function returned function is called,it should be print the message.

3 -create a function add(a) that returnes another function which takes b and returnes a+b.

Spread Operator :-

- the spread operator (...) in javascript it used to expand element of an array,objects or iterable into individual elements.

- simoly we can say that spread operator allows you to unpack values from array or object.

Higher order function :-

- a function that takes spread operator allows you to unpack values from arrays or object.
pratice Question :-

1. create a counter in javascript(increment & decreament).
2. create a simple web page with a button that changes text when clicked.


React js:-
>>>>>>>>....
- React js is a fronted javascript library.
- react was developed by facebook.by software engineer jordan walke.
- react is also known as react js or ReactJs.
- basically react is a tool for building UI(user interface) components.

NPX :-
- npx stands for node package execute.
- purpose-> it is an npm package runner bundled automatically with npm.
- function-> it allows you to run & execute javascript package directly from the npm ,without needing to install them permanentlly.
- storage -> it download the package to a temporary cache memory,execute the comand & clear it up right after.

NPM :-
- npm stands for node package manager.
- purpose-> it is the default package manager for node js.
- function-> it installs,update & deletes js packages and dependencies for our project.
- storage -> it saves package permanentlly either local inside our project's "node modules" folder or globally on our system.

React js History :-

- latest version of react js is 19.2.7
- initial release to the public was in july 2013.
- react js was 1st used in 2011 for facebook's newsfeed features.
- initially react gained lots of hate for the mix of javascript + HTML but in later stage or now these days 45% of software developer used react js as the core liberary for software development.
- ".jsx" is the extention of react js.
- jsx stands for 'javascript XML' means javascript+HTML.


------------------------------------------------------------------------------------------

- when you are installing react it will have multiple way to install and setup but there are 2 common way that we are using react.js is 

1. CRA(create-react-app)
2. Vite(faster way to install react js)

File Structure of a react js folder ->

1. readme.md ->

- we will use readme.md for write some description or outline of our project.

2. package.json->

- it will keep scripts,version details & dependency of our project.

3. package-lock.json ->

- it basically store dependency of package.json file.

4. .gitigone ->

- files & folder ignored by git tracking...

5. src (source folder) ->

- it is the main source folder where we can create file & write code in it.

6. Public ->
 - Public is used to take our website logo that show publically and we can store images and video in that public folder by creating separate separate folder.

7. Node Modules -> 
 - auto manages extrenal depandancies that need for execute the project and we can say it is the god father of the react js project.

props in React js:-



Practice Question from React JS :- 

1. create a functional component called "Greeting" that takes a "name" prop and display "Hello, <name>!"

expected output -> Hello , Rakesh ! 

2. create a component "userCard" that takes props: name, age & city and display them in a card format. 

expected output -> 
name : Rakesh 
Age : 23 
City : Bhubaneswar

3. create a component Button that accepts a label prop. if no label is passed, it should display "Click Me".

4. create a parent component App that passes a message prop to a child component "MessageBox". The child should display the message. 

React Hooks:-
>>>>>>>>>>>>>>>>>>>>>>>
- Hooks allow function to have  access to state & other react features without using classes.
- They provides diret API to react concept like props,state,context etc....
- basically hook is a function that let us "hook into" react state and lifecycle feature from functional component.
-  there are many types of hooks are there but most used hooks are...

1. useState()
2. useEffect()
3. useRef()
4. useMemo()
5. useContext()
6. useReducer()
7. useCallback()

# 1.useState() Hook in React ->

- the react useState() hook allows us to track the state of a functional component.
- state generally refers to data or properties that need to be tracking in an application.

import useState()->

import{useState} from 'react'

initialize useState ->
- we initialize our state by calling useState in our function component.
- useState accepts an initial state & return two value.

1. the current state
2. a function that updates the state

synatx -> 
const [state ,setState]=useState("initial value")
ex-> const[color,setColor]= useState("red")

useState() questions->

1. Toggle Button(on/off)
- create a toogle button that toggle between ON & OFF
- expected output:- ON-> OFF-> ON
2. create a TODO list
- user can add task
- tasks are displayed i a list
- each task has a delete button
3. Show/Hide password
- toggle button (show/hide)
- change input type dynamially

 # 2.useEffect() Hook in react ->

useEfect is a react Hook that lets us perform side effect in functional components, such as....
  -> fecting data from API
  -> updating the DOm
  -> setting up timer
  -> adding event listener
Syntax ;-
import {useEfect} from "react";

2. useEffect(()=>{
  //add side effects here
  return () =>{
  // cleanup code (Optional)
  }
}, [dependencies]);

1. Runs on every Render ->

- if you don't provide any dependency array, the effect runs after every render. 

Syntax:-
useEffect(()=>{
  console.log("component rerendered")
})

2. Runs only once (on Mount)
- pass an empty dependency array []. 

Syntax:-

useEffect(()=>{
  console.log("Componenet Mounted")
}, []);

3. Runs  when dependecy changes
- the efects runs only when the "count/dependecy" changes.
 syntax:-
 usewEffect(()=>{
  console.log("component Mounted")
 },[dependency])

4. cleanup function in useEffect ->
- useful for removing event listener, clearing timer etc...

Syntax :-
useEffect(()=>{
  //add stde effects here
  return () =>{
    //cleanup code (optional)
  }
},[dependemcy])

* Practice question on useEffect->

1. Create a component with a button and input field. print "component rendered" in console every time component re-renders.

2. Create 2 states-> 
   - count
   - name
print -> effect triggerd
   - only when either count or name changes
  
3. Create 
- one input (text)
- one counter (count)
- print "count effect" only when count changes. Not when typing in input.

4. Create a component where,
 - first egffect runs only once
 - second effect runs on every render
 - third effect runs only when count changes.

5. Create a login system with a boolean state "isLoggedIn"
 - when user logs in -> print "user Logged In"
 - when user logs out -> do nothimg.
 - condition ->  useEffect should runs only when "isLoggedIn" becomes true. 

Hint -> use dependency [isLoggedIn] & condition inside useEffect.

# 3.useRef() Hooks in react ->

- useRef() is a react hook let you store a value that does not cause re-render when it changes.

How we use it ->

- it stores a value using .current
- it does not re-render the component when updated.
- used for -
    - accessing dom element
    - storing previous value


Practice question ->
1. Create a component that ->
  - has a state count 
  - uses useRef to store the previous value of count 
  - show both :
     - current count
     - previous count 
2. create a component that ->
  - tracks how many times the component rendered.
  - use useRef
  - display render count in UI
3. create a component that ->
  - start a timer using setInterval
  - store interval ID using useRef
  - has 2 button 
      - start timer
      - stop timer
4. create a component that -> 
    - display a div 
    - show it's width on screen 
    - uses useRef() to access DOM 

use -> ref.current.offsetWidth

5. create a component that -> 
    - display "first render" on first load.
    - display "updated" on subsequent renders

use -> use boolean ref like : isFirstRender      

# 4.useMemo() Hooks in react JS :-

  - useMemo is a react hook that optimizes performance by caching (memoization) a value so it doesn't get recalculated on every render.

  - in simple words we can say- only recalculated when needed,otherwise reuse the old value.
  - syntax :-

  const memoization = useMemo(() => {
      // expensive calculation
      return value;

  },[dependency])    

- it runs the function when dependency changes.
- otherwise,it returns the cached value (memoized value/ storage value)

why use useMemo :-

- it prevent unneccasry calculation.
- improve promance
- useful for heavy computation/calculation
 
 practice Question of useMemo->
 practice Question of useMemo -> 

1. Remove duplicate from list (using useMemo)
    - create an array with duplicate values. 
    - arr = [1,2,2,3,4,4,5]
    - use useMemo to return a unique list
    - add an input field 

2. Calculate total price 
    - create a list of product 
    - cart = [
        {
            name: 'Shirt', 
            price: 500
        }, 
        {
            name: 'Shoose', 
            price: 1500
        }, 
        {
            name: 'Cap', 
            price: 300
        }, 
    ]
    - calculate total price using useMemo() 
    - add a text input

3. Count Even Numbers 
    - create a large array of numbers (ex. 1 to 10,000)
    - count how many nubers are even
    - use useMemo for counting 
    - add another state (like toggle button

 # 5.useCallback hooks in react js :-

 - useCallback is a react hook that remember a function so it doesn't get re-created on every render.

 Why we use it :-

 - in react,every time a component re-render & function are created again.
 - this can cause unneccessary re-render in child component.
 - so useCallback helps to prevent that problem.

 - synatx :-

 const memoizedFunction = useCallback(() =>{
  //function logic
 },[dependencies])

Questions (UseCallback)

🧪 1. Toggle Favorite Item
🔹 Task:
Show a list of items (e.g., movies)
Add a ⭐ button to mark as favorite
Pass a toggleFavorite function to child components
🎯 Goal:
👉 Use useCallback so the function doesn’t recreate on every render, preventing unnecessary child re-renders

🧪 2. Form Submit Handler Optimization
🔹 Task:
Create a form with multiple inputs (name, email)
Create a handleSubmit function
Pass it to a child button component
🎯 Goal:
👉 Use useCallback to ensure the submit function is stable across renders

🧪 3. Dynamic List Delete Function
🔹 Task:
Create a list of tasks
Add a delete button for each item
Pass a deleteItem(id) function to child components
🎯 Goal:
👉 Use useCallback to avoid recreating delete function unnecessarily

🧪 4. Window Resize Listener
🔹 Task:
Add a resize event listener in useEffect
Create a handler function for resize
🎯 Goal:
👉 Use useCallback so the function reference stays stable and
👉 useEffect doesn’t re-run unnecessarily

🧪 5. Counter with Multiple Buttons
🔹 Task:
Create a counter
Add buttons: Increment, Decrement, Reset
Pass functions to child components
🎯 Goal:
👉 Use useCallback so each function is not recreated on every render

1. Language Switcher ->
    - Create a context for language (English, Hindi, etc...)
        - add a button to switch language.
        - change displayed text based on selected language.
2. Shopping Cart Count ->
    - Create a CartContext to store cart items count
        - add "add to cart" button
        - displayed total item in nav-bar
3. Nested Component without Props ->
    - Create 3 components: APP -> Parent -> Child
        - Pass data using useContext instead of props
        - display data in child
        - Avoid prop drilling

# 6.useReducer() hooks in React JS :-
- useReducer() is a react hook used to manage complex state logics.
- we can say it is the powerful version of useState.
- best to use, When ->
    - State has multiple values.
    - logic is complex.
    - Many action changes the state.
Syntax :-
const [state, dispatch] = useReducer(reducer, initialState);
- where, state -> current value
        dispatch -> function to send action
        reducer -> function that updates the state
# Virtual DOM in React js :-

- virtual dom is a lightweight copy of the real DOM.
- like we can say ->
     - real dom -> Actual House
     - virtual dom -> a blueprint (copy of the house)
Process of the virtual DOM ->

- instead of changing the real dom every time,react uses virtual Dom for
   - updates the virtual dom
   - compares it with the previous version
   - changes only the necessary parts in real dom.

   Why virtual dom is useful ?

   - faster update
   - efficient rendering
   - avoid unnecessary full page reload
   - improve performance
# React router DOM in react js :-
- react router dom is a library used in react to handel navigation between pages without reloading the whole website.
- take  a example ->
    - /home
    - /about
    - /contact

 - react router lets you switch between these pages without refreshing the page.
  # Axios in react js :-
  - axios is a popular javascript library used to make HTTP request (API call) from the browser.
    - it helps you fetch data from API's
    - works with    

Tailwind CSS-

- tailwind css basically a utlity-first css framework.
- rapidlly build morden webites without ever leaving our HTML.
- with utility classes,we can style element different layout basis.
- it is highly customizable, low level css framework.
- the css framework packed with classes like flex,pt-4 etc.....