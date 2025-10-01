import React, { useState } from "react";

export default function Textforms(props) {
	const [text, setText] = useState("Enter the text");

	const handleUpChange = (e) => {
		let newText = text.toUpperCase();
		setText(newText);
	};

	const handledownChange = (e) => {
		let newText = text.toLowerCase();
		setText(newText);
	};

	const handleOnChange = (event) => {
		setText(event.target.value);
	};

	return (
		<>
			<div className="textforms-container">
				<label>{props.label}</label>
				<textarea
					name="description"
					rows="8"
					//   placeholder="Enter description..."
					value={text}
					onChange={handleOnChange}
				></textarea>
				<button id="btn" onClick={handleUpChange}>
					Convert to UpperCase{" "}
				</button>
				<button id="btn" onClick={handledownChange}>
					Convert to LowerCase{" "}
				</button>
			</div>
			<div className="textforms-container">
				<h2>Your text summary</h2>
				<p>
					Total number of words is {text.split(" ").length} and {text.length}{" "}
					characters
				</p>
				<p>{0.008 * text.split(" ").length} minutes read</p>
			</div>
		</>
	);
}
