import React from 'react'

function FileInput(props) {
    return (
    <>
        <label htmlFor="fileSelector" className={"h-full w-full flex justify-center items-center flex-col " + (props.className??"")}>
            <img src={ props.photo } alt="file Selector" className={ props.photo_class_name } />
            <span className={ props.todo_class_name }>{props.todo}</span>
            <span className={ props.title_class_name }>{props.title}</span>
        </label>
        <input  id="fileSelector" type="file" style={ { display: "none" } } autoComplete="file" {...props} />
    </>
  )
}

export default FileInput