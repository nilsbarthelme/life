
function CheckBox(id) {
    return <input type="checkbox" key={id}/>
}

function checkBoxList() {
    var result = []
    for (var i=1;i<=10;i++) {
        result.push(CheckBox(i));
    }
    return (<div>{result}</div>);
}

function Grid() {
    return (
        <div>
           {Array.from(Array(10), (_, index) => checkBoxList())}
        </div>
    )
}

export default Grid;