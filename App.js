import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement("div", {id: "Parent"}, [
    React.createElement("div", {id: "child"},
    [
        React.createElement("h1",{}, "I am a h1 tag"),
        React.createElement("h2",{}, "I am a h2 tag")
    ]),
    React.createElement("div", {id: "child2"},
    [
        React.createElement("h1",{}, "I am a child2 h1 tag"),
        React.createElement("h2",{}, "I am a child2 h2 tag")
    ])
])


const heading = React.createElement("h1", {}, "Hello World from React!!!");
console.log(parent);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);