SYLLABUS FOR MERN STACK WEB DEVELOPMENT

    1.HTML (structuring the wedsite)
    2.CSS (Styling the web pages)
        - Bootstrap (light weight frmework)
        - Tailwind (light weight framework)
    3.Javascript (Building logic / function)
        - React JS (Library of JS)
        - Next JS ( framework of react JS)


    Backend part:-

    4. Node JS
        - Express JS (Framework)

    Database part:-

    5. MongoDB
        - Mongoose (Framework)

    API intregration and security:-

    6. Restful API integration
    7. Authentication and Authorization

    Artificial Intelligence:-

    8. Basic LLM's model (Large language model)
    9. Promt Enginnering
    10. ChatGPT/ OpenAI/ Gemini etc..
    11. At chatbot

    Deployment and Devops part:-

    12. Hosting in vercel, render like cloud platform
    13. Use docker / AWS for Development and pipeline

    Capstone project:-

    14.Build end-to-end MERN stack project
    15. At integration with MERN

HTML :

HTML stands for HYPER TEXT MARKUP LANGUAGE.

- It is used for structuring the websites.
- Html is a markup language because it contains the skeleton structure of a webpage.
  and it is build on tags.
- All the HTML it written with tags.
  The main element of HTML is <html> tag.

Head:

- in head tag we have some tags like <title> & some meta elements.
- <title> tag contains our website title in the title bar.
- meta elements help us to create responsive with some size.
- we also attatch some external style sheet link in that head tag.

Body :

- body contain all the page structure of a webpage.
  we can design & develop all the things in the body part.

Heading:

- Heading is a major element in our HTML page.
- there are 6 types of header are there (h1-h6)
- <h1> is the largest heading & <h6> is the smallest.
  Paragraph:
- Paragraph plays a major role to describe our data or information breifly.
- it is denoted by a element <p>.
  Break:
- it is used to break the line and create a newline. it is denoted by <br>.
- it is a single tag.
  Horizontal tag:
- it is used to create a horizontal line.
- it is also a single tag.
  Image tag:
- to put an image in our website, we need <img> tag to add image.
- it is a single tag.
- in img tag, there are some elements to configure image in the right direction.
- attributes describe the behaviour of an HTML element.
- atributes in <img> tag are:
  -> src (image source)
  -> alt (alternate of the image, image name can be put)
  -> height (image height)
  -> width (image width)
  Anchor tag:
- it is used to attach external links in our web pages.
- it is denoted by <a>.
- anchor tag contains 2 attributes -> href and target
  -> href (hyper reference) : reference a point or page on another web page.
  -> target : how we can open that link.
  |-> \_self : it opens that link in our own website itself.
  |-> \_blank : it opens the link by creating a new tab.
  HTML Formatting :
- to format the text in a proper way.
- there are 10 types of formatting.
  -> <b> : for BOLD.
  -> <i> : for ITALICS.
  -> <em> : to emphasize the text.
  -> <small> : for small text.
  -> <ins> : for insert text.
  -> <del> : delete text.
  -> <mark> : mark text.
  -> <strong> : stronger text.
  -> <sup> : superscript.
  -> <sub> : subscript.

  HTML Table :-

- As we draw a normal table to maintain our data so html also provide a table like structure .
- <table> is the main tag of the html.
- Inside html table we have :-
  - <tr> -> table row
  - <td> -> table data
  - <th> -> table heading

  sl. no. name salary
  1 Malay 10000
  2 Satya 20000
  3 Rakesh 30000
  4 Chiku 40000

HTML List :-

- As our day to day life, when we store some data inside a proper format that we called our list of data.
- HTML also provide a list to store some data inside it.
- In HTML there are 2 types of list are there :-
  1. Unordered list:-
     - When we store that data in a un-organized form that called our unordered list.
     - It is denoted by <ul>.
     - Inside <ul> tag we have <li> tag.(<li> -> list item)

  2. Ordered list :-
     - When we store that data in a organized form that called oredered list.
     - It is denoted by <ol>.
     - Inside <ol> tag we have <li> tag.( <li> -> list item)

Example-

- My fav skills are ->(UL)
  - HTML
  - CSS
  - JS
- My fav hobbies are ->(OL)
  - read newspaper
  - do coding
  - practicing

Block Level Element & Inline element in HTML :-

Block level Element :-

- A block level element alwaysnstarts on a new line, and the browser automatically add some space before & after the element.
- A block level element always takes up the full width available.
- Ex- <div>,<p>,<main>,<form>, <section> etc...

Inline Element :-

- An inline element does not starts on a new line.
- An inline only takes up as much width as necessary
- Ex- <span>,<button>,<sup>,<sub>,<br> etc...
  Form in html :-

- An HTML form is used to collect some user input for the data storage purpose.
- <from> tag is the main tag of html from.
- inside <from> tag we have lavel & input tag for take the user input.

- there are some input tags like->

1.  <input type= "text>
2.  <input type="button">
3.  <input type="checkbox">
4.  <input type="color">
5.  <input type= "date">
6.  <input type= "email">
7.  <input type= "file">
8.  <input type= " hidden">
9.  <input type= "image">
10. <input type= "month">
11. <input type= "number">
12. <input type= "password">
13. <input type= "radio">
14. <input type= "range">
15. <input type= "search">
16. <input type= "submit">
17. <input type= "time">
18. <input type= "url">
19. <input type= "week">
20. <input type= "tel">

**Semantic tag in html:-**

writing semantic tag

---

CSS :-

- CSS Stands for cascadding style sheet.
- basically css works for the designing & styling our web pages.
- css is not a programming language, it's a styling language..

- syntax:-

selector{
propoties: values;
}

ex:-

h1{
color:red;

}

- in the above example h1 is the selector, color is the properties & red is the value of the properties.
- there are 3 types of css present. likr...

1.  inline css:-
    - we used inline css inside the tag name.
    - inline css ave highest priority by compare with other types of css.
    - we can put our styling by creating a "style" attribute inside the tag.

2.  Internal CSS:-

- we used internal css inside <head> tag, by creating a <style> tag iside it.
- internal css used many cases for small codebase.

3.  External CSS:-

- we used external css by creating a sparate css file and link that file in our HTML page.
- we can link the external css file by <link> tag.
- it is most popularly used because everyone wants to see the clean code so all files have to be separated.
  Selectors in CSS :-

- we used css selectors for selecting an HTML element for the shake of designing.
- There are basically 5 types of selectors are there...

1. ID selector :-

- ID selector is a type of selector that used for unique design.
- It is denoted by "#".

2. Class selector :-

- Class selector is a type of selector that used for similar design in multiple element.
- it is denoted by "."

3. Group selector :-

- Group selector is a type of selector that used for design more than one element by creating a group.

4. Universal selector :-

- Universal selector is a type of selector that used for design whole HTML element in a single design.
- It is denoted by "\*".

5. Element selector :-

- Element selector is a type of selector that used for design single single element separately.

Practice task :-

1. Create a simple div with an id "box". Add some text content inside th div. Set it's background color to "blue".

2. Create 3 headings with h1, h2, and h3. Give them all a class "heading" & set color of heading to "red".

Properties in CSS :-

1. color : red/blue/green etc...
2. background-color : red/green/blue etc...
3. text-align : left/right/center
4. text-decoration : underline/ overline/ line-through
5. font-weight : normal/ bold/ bolder/ 100/ 300/ 900 etc...
6. font-family : italic/ san-serif/ roboto/ cursive
7. line-height : 1/ 2/ 4/ 5 etc....
8. text-transform : uppercase/ lowercase/ capitalize

etc....

Box model in CSS :-

- Box model is used for properly placed the element in the right direction.
- It measures all the size of that particular element and place them.
- There are 5 types of box model are there....

1. Height
2. Width
3. Border (border-radius)
4. Margin (left, right, top, bottom)
5. Padding (left, right, top, bottom)

Display properties in CSS :-

- we used display property to showcase our element in a proper form to display.
- basically there are 4 types of display property like...

1. display-inline -> takes only the space required by the element.
2. display-block -> takes full space available in width.
3. display-inline-block -> similar to display inline but difference is that when we apply padding over here.
4. display-none -> to remove element from the document flow. (none - nothing)

Flex-Box in CSS :-

- we can use CSS flex box to create one dimensional design in a single page.
- flex-box have some properties like...

1. display: flex;
2. flex-direction: row/row-reverse/column/column-reverse
3. justify-content: center/ space-between/ space-evenly/ space-around
4. allign-item: center/ top/ buttom
5. flex-wrap: wrap/ no wrap
   Grid-Layout in CSS :-

- CSS grid layout is a two dimensional layout system for the web.
- A grid is collection of horizontal & vertical lines creating a pattern against which we can line up our design element.
- some important properties of grid layout...

1. display: grid;
2. grid-template-column: repeat(4,1fr)/ 100 200 300;
3. grid-gap: 20px/ 30px etc...
4. grid-auto-rows: 100px/ 200px etc...

CSS units :-

- basically there are multiple units in css but we will discuss some imp. units.

1. px (pixel) - fixed
2. % (percentage) - percentage fully depends upon their parent element

ex.
rakesh - 100 -> 20% -> 20
bikash - 1000 -> 20% -> 200 3. vh (viewport height) & vw (viewport width) -> it will increase or decrease their size as per the screen size. 4. vmax (viewport max) -> if the screen size can be squized to a phone screen so our content can be small so it break that and create a new line of content. 5. en & rem (root unit of CSS) -> we can handle all the tag by a root element/ tag so that it would be feasible our content.

html - semantic tags
CSS - animation (scale, skew, rotate etc...) & keyframes, posiy=tion property.

Position property in CSS :-

- the position property specify the type of positioning method used for an element.

- there are 5 types position property are there...

1. static - default value, it's not change their position.
2. relative - the element is positioned relative to it's normal position.
3. absolute - the element is positioned relative to it's ancestors.
4. fixed - the element is positioned relative to the browser window.
5. sticky - the element is positioned based on the user scroll position.

Animation in CSS :-

Animation (transition) :- to change the state of an object.

- transition enables you to define the transition two states of an element.
- some important transition properties are...

1. transition-property : property you want to transition (font-size, color, bg color)
2. transition-duration : 2s/ 3s/ 4s etc...
3. transition-timing-function : easy-in/ easy-out/ linear/ steps(4) etc...
4. transition-delay: 2s/ 3s/ 4s etc...

- transition shorthand (property names/ timing-function/ duration/ delay)
  transition : font-size 2s easy-in 5s;

Animation (transform):-

- it is used to apply 2D & 3D transformation to an element.

1. Transform (Rotate) ->
   - rotate: 45deg;
   - rotateX: 45deg;
   - rotateY: 45deg;
   - rotateZ: 45deg;

2. Transform (Scale) ->
   - transform: scale(2/3 etc...)
   - transform: scale(1,2)
   - transform: scaleX(0,5)
   - transform: scaleY(0,5)

3. Transform (Skew) ->
   - transform: skew(45deg);
   - transform: skewX(45deg);
   - transform: skewY(45deg);

rest topic->

HTML - SEMANTIC TAGS
CSS - key frame animation

**Java script** :

- java script is used to for building logics of a web page
- java script is a high level programming language , used in both client side (frontend) as well as server side (backend).
  -java script comes from echma script so we see the latest versionof java script in terms of echma script.
- the latest version of java script is ES16.
- Node js is the run time environment of the java script.

**variable in javascript:** :

- variable is a container to store some digital data insdie it.
- there are 3 types of variable in js.....such as....

1. var :

- var is a type of variable which is used for changing the variable value in later stage.
- var is used in older browser so now in this days we will don't use the var most of the cases.

2. let :

- let is type of variable which is also used for changing the variable value in the later stage.
- let is a block scope or function scope so we have been used let most of the case.
-

3. const = constant.

**rules for creating the variable name:** :

- variables names are case sensative "a" and "A" is different.
- onlly letter , digits , underscore and special character is allowed.
- do not keep white space.
- only letter ,underscore and special character (only "$" and "\_") should be the first chacarter only.
- reserved words cannot be a variable name. such as for, while, var, let, console etc....

**data types in js:** :-

- data type is an attribute assosiated with a piece of data that tells a computer system how to interprit its value.
- in data type we use type of operator to know , what type of data it is.
- mainly is java script there two types data ttype are there .

1. primitive datatype :-

- primitive datatype are of 7 types in js. there are...

1. number :-number are the type of datatype those it contain some numerical values.
2. boolean :- boolean datatype includes true and false.
3. undefined :- the data which cannot define.
4. null :- nothing
5. bigInt :- big integer value.
6. string :- sequence of character.
7. symbol :- symbol includes one symbol of more than one value.

8. reference / non-primitive datatype

- this data type hold multiple element in a single frame.
- there are three types the reference data type , such as...

1. array:-

- it is a collection of similar type of data store in contigious memory location
- array index start from zero.

2. object:-

- object is a reference data type which can store more than one element in a single frame.
- mainly objects are working on (key:value) pair.

ex:

let hari= {
"name": "hari babu",
"phone num": 597776979
}
in the above example left side called : keys and right side is the value.

3. function:-

- function is a block of code thet performs specific task.
- it reduce code complexity.
- syntax:-

function creation:

function my_schedule(){
console.log("i woke up early)
console.log("then take shower)
console.log("eat breakfast)
}

**operator in js** :-

- operator are the key features to do some task or operate some task.
- ex. A+B
- HERE A & B are the operands and + is the operator.

- in js there are 5 operators. such as :--

1. arithmetic operator -> (+, -, \* , / , %, \*\*)
2. assignment operator -> (=, +=, -=, \*=, /=, %=, \*\*=)
3. comparision operator -> (==, !=,===,<,>,<=,>=)
4. logical operator -> (logical AND(&&), logical OR(||), logical NOT(!)).
5. unary operator -> increament (++), decreament(--).

**conditional statement** ->

- There are three types of conditional statement, there are :

1. if ->

- if condition is true statement is true.

- syntax:
  if(condition){
  statement
  }

2. if-else ->

- if condition is true then statement is true otherwise false.
- syntax:

if(condition){
statement
}
else(condition){
statement
}

3. if-elif ->

- it's check the condition multiple times , where the condition is true , it returns the statement.

- syntax:

if(condition){
statement
}
else(condition){
statement
}
if(condition){
statement
}

**loops in js** ->

1. for ->

- syntax:

for (initialization ; condition; updation){
statement
}

**string in java script** ->

- string is a sequence of character used to represent text.
- create a string -> let str= "web bociket".
- we calculate length -> str.length property.
- we calculate the string index -> str[0],str[1],str[2].....etc

string literals & interpolation ->

string literals:-

- it is the way to embeded expression in string .
- it is denoted by symbol " `` " .

string interpolation:-

- to create string by doing substitution of placeholder.
- ex. -> string text ${expression} string text.

escape symbol in string :-

1. \n -> new line
2. \t -> new tab

string methods:-

1. str.toUppercase()
2. str.toLowercase()
3. str.trim()
4. str.slice(start, (end-1))
5. str1.conact(str2)
6. str.replace(oldVal,newVal)
7. str.replaceAll(oldVal,newVal)
8. str.charAt(idx)

// ARRAY IN JAVASCRIPT ->

- an array is a collection of items.
- ex. let arr =["iron man" , "bat man"]
- array index start from zero.
- index of array -> arr[0], arr[1], arr[2]....etc

// LOOPING OVER AM ARRAY:-

- loop -> iteration
- syntax ->
  for (let i=0 i< arr.length(); i++){
  statement
  }

// METHODS OF ARRAY

1. push(): add and element to end of an array
2. pop (): remove from the end of an array
3. toString(): convert array to string
4. concat() : join multiple array
5. unshift() : add an element to the start of an array
6. shift() : remove an element to the start of an array
7. slice() : return a piece of the array
8. splice() : change original array( add , remove , replace)

practice qsn ->

1. for a given array with marrks of students -> [78,90,54,32,98,25,70].
   fine the average of the student.

2. for a given array wth price of 5 items-> [ 789,234,321,453,571]
   all items have an offer of 10% off of them. change the array to store final price after applying offer.

**FUNCTION IN JAVASCRIPT :-**

- it is a block of code that perform a specific task, can be invoke or called whenever we need .
  -ex. (in-build function)

1. console.log("hello")-> in this code .log() is a fuction
2. "abc" .toUppercase() -> in this code .toUppercase() is a function
3. [1,2,3] .push(4) -> in this code .push() is a function

There are two type of function in js , there are -

1. Normal function->

- Type a functuon->

: function creation:
syntax:-

function function_name(){
// statement
}
: function calling:-

function_Name()

- Type b function->

: function creation:

function function_name(parameter_1, parameter_2){
// statement
}
: function calling:-

function_name(arg_1, arg_2)

2. Arrow function ->

- it is a compact way to writing a function.
- it uses map function to retrive thee backend data , filter() function for filterise the data etc..

// function creatio->

const function_name = (param_1, param_2) =>{
// statement
}

// function calling->

function_name(arg_1, arg_2)

// example for normal and arrow function:-

- normal function ->

function sum(a,b){
return a+b;
}
sum(2,3)

- arrow function ->

const sum =(a,b) =>{
return a+b;
}
sum(2,3)

practice qsn=>

1. create a function using the"function" keyword that a string as an argument and return the number
   of vowels in thea string.(TCS)

**map method / function in js:-**

- create a new array with result of some operation .The value its call back return are used to sorm a new array. Normally we carete a new array by calling the functionn in every array element.

- map does not change the original array
- it does not execute the function for empty array.
- syntax:-
  arr.map(callbackfunction (value,index.array))

**filetr method/function in js:**

create a new array of element that gives true for a condition / filterization.

- ex all even array in the given digits.

let newArr= arr.filter((val)=>{
return val%2===0;
})

for each loop in array:

- arr.forEach(callbackFunction)
- callbackFunction -> it is a function to execute for each element in the array.
- callback function is a function that passed as an argument of another function.

advance js:-

1. DOM.
2. event and event handling
3. Sync & Async code (Promise, .then, .catch, async & await)
4. API handling

DOM in java script :-

- DOM stands for document object model.
- when a web page is loaded , the browser create a document object model of that page.
- the html dom model is constructed as a tree like structure.

windows -> document -> HTML -> Head -> meta tags & title
-> body -> h1 , h2, imt etc...

why we used DOM in javascript:-

- javascript can chage all the html element i the page.
- js can create , delete , and edit any html page directly through DOM.
- js can also access css styling directly.

window object:-

- the window object represents an open window in a browser .
- it is a browser object & it autometically created by browser.
- it is also a global object with lots of properties & methods.

DOM manipulation :-

1. selecting with ID -> document.getElementById("myId")

2. selecting with class -> document.getElementsByClassName("myClass")

3. selecting with tag -> document.getElementsByTagName("p")

4. Query selector ->

- document.querySelector("id/class/tag")
- document.querySelectorAll("id/class/tag")

5. attributes ->
   - getAttribute(attr) -> to get the attribute value.
   - setAttribute(attr,value) -> to set the attribute value.

6. insert element ->
   - node.append (ele) -> adds at the end of the node (inside)
   - node.prepend (ele) -> add at the start of the node(inside)
   - node.after (ele) -> add after the node (outside)
   - node.before (ele) -> adds before the node(outside)

7. delete element ->
   - node remove(ele) -> remove the node

   promise in javascript:
   - it is a solution on callback hell.
   - syntax:-

   let promise = new Promise((resolve,reject)=>{
   // statement
   })

   a java script promise object can be -->>
   1. pending -> the result is undefined.
   2. resolved -> the result is a value(fulfilled)
   3. reject -> the result is an error.
   - promise.then((res)=>{
     //statement
     })

   - promise.catch((err)=>{
     //statement
     })

   asycn and await in js:-
   - asycn function always return a promise.
   - synntax:-

   asycn function myFunction(){
   // statement
   }

   note:- await pause the execution of its surroundings async function until the promise is selected.

   API handling/ fetch API:-

- the fetch API provides an interface for fetching data .
- it uses Request and Response object.
- the fetch() method is used to fetch a data .
- syntax:--

let demo = fetch(URL)

- json -: javascript object notation

status code of node js:-

- 200-> ok
- 201-> created
- 202-> accepted
- 300-> multiple choice
- 302-> found
- 400-> bad request
- 402-> payment required
- 404-> Not found
- 406-> not accept
- 408-> request timeout
- 500-> internal server error
- 502-> bad gateway
- 504-> gateway timeout




**React JS**:-

- React js is a frontend js library.
- React was developed by facebook by software engineer jordan walke.
- React is also known as react js or reactJS.
- Basically react is a tool for building UI(user interface) components.

-NPX :-

- npx stands for node package execute.
- purpose -> it is an npm package runner bundled automatically with npm.
- function -> it allows you to run and execute js package directly from the npm ,without needing to install them permanently.
- storage -> it download the package to a temporary cache memory, execute the command & clear it up right after.

-NPM :-

- Npm stands for node package manager.
- purpose -> it is the default package manager for node js.
- function -> it installs, update and deletes JS packages and dependencies for our project.
- storage -> it saves package permanently either locally inside our project's "node modules" folder or globally on our system. 

- ReactJS history :-

- latest version of react js is 19.2.7
- Initial release to the public was in july 2013.
- React Js was 1st used in 2011 for facebook's newsfeed features.
- initially react gained lots of hate for the mix of js+HTML but in later stage or now these days 45% of software developer used react js as the core library for software development.
- ".jsx" is the extension of react js.
- jsx  stands for 'javascript xml' means javascript + html.

--------------------------------------------------------------------------

- when you are installing react it will have multiple way to install and setup but there are 2 common way that we are using react js is 

1. CRA (Create-react-app)
2. Vite (fastest way to install react js)

file structure of a react js folder ->

1. readme.md -> readme.md for write some description or outline of our project.

2. package.json -> It will keep scripts, version details & dependency of our project.

3. package-lock.json -> It basically store dependency of package.json file.

4. .gitignore -> files & folder ignored by git tracking....

5. src(source folder) -> It is the main source folder where we can create file & write code in it.

6. public -> Public is used to take our website logo that show publically and we can store image and videos in that public folder by creating separate separate folder.

7. node-modules -> Auto manages external dependencies that need for execute the project and we can
                  say it is the god father of 




practice question from react JS:-
1. Create a functional component called "greeting" that takes a "name" prop display "hello,<name>!"
expected output -> Hello,Rakesh!

2. create a component "usercard" that takes props: name,age &city and display them ina card format.

expected output ->
name: Rakesh
Age: 23
City: Bhubaneswar



1. It is runs on  every Render->

- If you dont provide any dependency array , the effect runs after every render.

syntax:-

useEffect(()=>{
  console.log("component rendered")
})

2. runs only once(on mount)

- pass as empty dependency array[].

syntax:-

useEffect(()=>{
  console.log("component mounted")
}, []);

3. runs when dependency chanhges.

- the ffects runs only when  the count/dependency changes .

syntax:

useEffect(()=>{
  console.log("component mounted)

}, [dependency]);

4. cleanup funnction in useEffect.

- useful for removing event listner, clearing tiner etc...

syntax:

useEffect(() => {
  // add side effect here
  return()=> {
    // cleanup code(optional)
  }
}, [dependencies]);

         Peactice questions:

Practice question on useEffect -> 

1. create a component with a button and input field. print "component rendered" in console every time component re-renders. 

2. create 2 states -> 
   - count 
   - name 

   print -> effect triggered

   - only when either count or name changes 

3. create 
    - one input (text)
    - one counter (count)

    - print "count effect" only when count changes. Not when typing in input. 

4. create a component where, 
    - first egffect runs only once 
    - second effect runs on every render 
    - third effect runs only when count changes. 

5. create a login system with a boolean state "isLoggedIn". 

    - when user logs in -> print "user Logged In"
    - when user logs out -> do nothing. 

    - condition -> useEffect should runs only when "isLoggedIn" becomes true. 

Hint -> use dependency [isLoggedIn] & condition inside useEffect.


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


useCallback hooks in react js :-

- useCallback is a react hook that re,member a function so it does not get re-created on every render.

why we use it:

- in react , every time a component re-render & function are created again.
- this can cause unnecessarry re-render in child component.
- so useCallback helps to prevent that problems.

- syntax:-

const memorizedFunction= useCallback(()=>{
  // function logic
}, [dependencies])

# use context hooks in react js:------->>>>>>>>
useReducer Hooks in react js :-

  - useReducer is react Hook used to manage complex state logics.
  - we can say it is the powerful version of useState.
  - Best to use , when:
    - stage has multiple values
    - logic is complex
    - many action changes the state.

  - Syntax:
    
    const [ state, dispatch] = useReducer(reducer,initialState);

    - where,state-> current value
            dispatch-> function to send action
            rediucer -> function tha updates the state

Virtural DOM in React JS:-

   - virtual dom is the lightweight copy of the real DOM.
   - LIke we can say ->

      - Real DOM -> Actual House
      - Virtual DOM -> A blueprint  (copy of the house)

 Process of the Virtual DOM :-
   
   - Instead of changing the real dom every time, react uses virtual dom for -->
         
       - Updates the virtual DOM
       - Compares it with the previous version
       - Change only the necessary parts in real DOM.

why virtual Dom is usefull:----

- faster update
- efficient rendering 
- avoid unnecessary full page reload
- improve performance

# React Router Dom:--

- react router dom is a library used in react to handle navugation between pages without reloading the whole website.

for example:

- /home
- /about
- /contact

- react router lets you switch  between these pages without refreshing the page.
 
 axios in js:-

- axios is a popular javascript library used to make HTTP request (API call) from the browser.
  - it helps you fetch data from API's
  - work with GET, POST, PUT, PAATCH , DELETE.
  - return data in a clean json format.
  - mainly easier than fetch() 