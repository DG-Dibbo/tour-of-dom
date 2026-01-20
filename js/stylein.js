alert('style in js file loaded');

const fruitTitle = document.getElementById('fruit-title');
// style the title
fruitTitle.style.color = 'green';
fruitTitle.style.fontSize = '24px';
fruitTitle.style.fontWeight = 'bold';
fruitTitle.style.textAlign = 'center';


// where to add the items
const fruitItem = document.getElementById('items');
// what to add
const div1 = document.createElement('div');
const div2 = document.createElement('div');
const div3 = document.createElement('div');
const div4 = document.createElement('div');
const div5 = document.createElement('div');
const div6 = document.createElement('div');

fruitItem.appendChild(div1);
fruitItem.appendChild(div2);
fruitItem.appendChild(div3);
fruitItem.appendChild(div4);
fruitItem.appendChild(div5);
fruitItem.appendChild(div6);

// const li1 = document.createElement('li');
// const li2 = document.createElement('li');
// const li3 = document.createElement('li');
// const li4 = document.createElement('li');

// function to create list item
function createListItem(fruitName) {
    const li = document.createElement('li');
    li.innerText = fruitName;
    return li;
}

// function to style list item
function styleListItem(div) {
    const style = {
        backgroundColor: '#6e1b1b',
        padding: '20px',
        color: 'white',
        gap: '10px'
    }

    for (const key in style) {
        div.style[key] = style[key];
    }

}

div1.appendChild(createListItem('Mango'));
div1.appendChild(createListItem('Coconut'));
div1.appendChild(createListItem('Grapes'));
div1.appendChild(createListItem('Strawberry'));

div2.appendChild(createListItem('Litchi'));
div2.appendChild(createListItem('Guava'));
div2.appendChild(createListItem('Papaya'));
div2.appendChild(createListItem('Pineapple'));

div3.appendChild(createListItem('Muskmelon'));
div3.appendChild(createListItem('Pear'));
div3.appendChild(createListItem('Pomegranate'));
div3.appendChild(createListItem('Jackfruit'));

div4.appendChild(createListItem('Blackberry'));
div4.appendChild(createListItem('Rose Apple'));
div4.appendChild(createListItem('Plum'));
div4.appendChild(createListItem('Jujube'));

div5.appendChild(createListItem('Cherry'));
div5.appendChild(createListItem('Coconut'));
div5.appendChild(createListItem('Grapes'));
div5.appendChild(createListItem('Strawberry'));

div6.appendChild(createListItem('Mango'));
div6.appendChild(createListItem('Lemon'));
div6.appendChild(createListItem('Peach'));
div6.appendChild(createListItem('Dragon Fruit'));

// style the items

// div1.style.backgroundColor = '#6e1b1b';
// div1.style.padding = '20px';
// div1.style.color = 'white';

styleListItem(div1);
styleListItem(div2);
styleListItem(div3);
styleListItem(div4);
styleListItem(div5);
styleListItem(div6);

fruitItem.style.display = 'flex';
fruitItem.style.justifyContent = 'center';
fruitItem.style.gap = '50px';
fruitItem.style.listStyleType = 'none';
fruitItem.style.backgroundColor = 'black';
fruitItem.style.height = '200px';
fruitItem.style.alignItems = 'center';

const simplepart1 = document.getElementsByClassName('part1');
simplepart1[0].style.backgroundColor = '#6e1b1b';
simplepart1[0].style.padding = '20px';
simplepart1[0].style.color = 'white';
