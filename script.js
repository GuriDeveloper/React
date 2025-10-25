

// const root = document.getElementById('root')

const heading = React.createElement('h1',{},'Hello')

/*
1. React.createElement is a React API to create a React element.

2. It does not create a real DOM element yet — it creates a virtual DOM element (an object representation in memory). 
*/

const root = ReactDOM.createRoot(document.getElementById('root'))
// we need one root so that react can do DOM manululatipns inside it
/* 
1. Root now holds a React root object that can render React elements into the page.
2. Creates a React root container inside that div.

3. This is required in React 18+ to enable concurrent features and efficient DOM updates.

4. You can only have one root per container; React manipulates the DOM inside this root.
*/
const parent = React.createElement('div',
    {id:'parent'},
    React.createElement('div',
        {id:'child'},
        React.createElement('h1',{},['I\'m a h1 tag','another text'])
    )
)

const siblings = React.createElement('div',
    {id:'parent'},
    React.createElement('div',
        {id:'child'},
        [React.createElement('h1',{},'I\'m a h1 tag'),
        React.createElement('h2',{},['I\'m a h2 tag',' another tag'])]
    )
)
console.log(siblings)
root.render(siblings)

/*
1. .render() is a ReactDOM method that renders a React element into the root container.

2. It takes the virtual DOM object (heading) and updates the real DOM inside <div id="root">.
*/


/*
<div id="parent">
    <div id="child">
        <h1></h1>
    </div>
</div> 
*/

