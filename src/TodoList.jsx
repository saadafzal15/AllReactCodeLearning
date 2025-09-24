
import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [headingInput, setHeadingInput] = useState('');
    const [listInputs, setListInputs] = useState({});

    const HandleAddTodo = () => {
        if (headingInput.trim() !== '') {
            setTodos([...todos, { heading: headingInput, lists: [] }]);
            setHeadingInput('');
        }
    }

const handleDeleteTodo=(deleteIndex)=>{
const updatedTodos = [...todos];  // make a copy
  updatedTodos.splice(deleteIndex, 1); // delete 1 element at given index
  setTodos(updatedTodos);
}
const handleAddList=(index)=>{
    if (listInputs[index] && listInputs[index].trim() !=='') {
        const newTodos=[...todos];
        newTodos[index].lists.push(listInputs[index]);
        setTodos(newTodos);
        setListInputs({ ...listInputs,[index] : ''})

    }
}
const handleListInputChange =(index ,value)=>{
 setListInputs({ ...listInputs, [index]: value });

}

    return (
        <>
            <div className="todo-container">
                <h1 className="title">My Todo List</h1>
                <div className="input-container">
                    <input
  type="text"
  className="heading-input"
  placeholder="Enter heading"
  value={headingInput}
  onChange={(e) => setHeadingInput(e.target.value)}
/>


                    <button className="add-list-button" onClick={HandleAddTodo}>Add Heading</button>
                </div>
            </div>

            <div className="todo_main">
                {

                    todos.map((todo, index) => (
                        <div key={index} className="todo-card">
                            <div className="heading_todo">
                                <h3>{todo.heading}</h3>
                                <button className="delete-button-heading" onClick={(index) => {
                                    handleDeleteTodo(index)
                                }} > Delete Heading</button>
                            </div>

                            <ul>
                                {
                                    todo.lists.map((list,listIndex)=> (
                                        <li key={listIndex}
                                        className='todo_inside_list'>
                                        <p>{list}</p>

                                        </li>
                                    )
                                
                                    )
                                }
                            </ul>
                            <div className="add_list">
                                <input type="text" 
                                className='list-input'
                                placeholder='Enter List Items'
                                value={listInputs[index] || ''}
                                onChange={(e) => handleListInputChange(index, e.target.value)}/>
                                <div className="add-list-button" onClick={()=>handleAddList(index)}> Add List </div>
                            </div>
                            
                        </div>
                        
                    
                    ))}
            </div>
        </>
    );
};

export default TodoList;
