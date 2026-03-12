import { useState } from 'react'

function App() {

const [items, setItems] = useState([]);
const [amtVal, setAmtVal] = useState("");
const [dateVal, setDateVal] = useState("");
const [reasonVal, setReasonVal] = useState("");



function OnchangeAmt(event){
  setAmtVal(event.target.value);
};

function OnchangeDate(event){
  setDateVal(event.target.value);
};

function OnchangeReason(event){
  setReasonVal(event.target.value);
};

function Onsubmit(event){
  event.preventDefault();

  
  if (amtVal.trim() === "") return;

  setItems([...items, {amtVal,dateVal,reasonVal}]);
  setAmtVal("")
  setDateVal("")
  setReasonVal("")
  
};

  return (
    <>
    <div className="px-10 pt-1.5">
      <div className="flex justify-between">
        <h1 className="bg-red-800 p-2 rounded-2xl">Expense Tracking</h1> <button className='bg-green-700 hover:bg-green-400 hover:cursor-pointer p-2 rounded-2xl'>Add Expense</button>
      </div>
    </div><br />

    <div>
      <form onSubmit={Onsubmit} className='flex justify-center'>
          <div>
          <label className='text-lg font-extrabold font-serif m-auto m-b'>Adding Expense:</label><br />
          <input onChange={OnchangeAmt} type="text" id="txt" placeholder='amount'  
       className='flex content-center px-2 py-2 mt-1'/><br />
          <input onChange={OnchangeDate} type="date" id="txt" placeholder='date' 
      className='flex content-center px-2 py-2'/><br />
          <input onChange={OnchangeReason} type="text" id="txt" placeholder='reason for expense' 
       className='flex content-center px-2 py-2 mb-2'/><br />
          <button type='submit' className='bg-blue-400 flex content-center px-2 py-2 rounded-xl hover:bg-blue-800 hover:cursor-pointer font-serif'>Submit</button>
          
          </div>
      </form>

     <div className='flex justify-center'>
        <ul className='w-80'>
        {items.map((item, index) => (
          <li className='bg-gray-500 font-extrabold mt-2.5 py-1.5 px-1' key={index}>
              {item.amtVal} - {item.dateVal} - {item.reasonVal}
            </li>
        ))}
      </ul>
     </div>
    </div>
    </>
  )
}


export default App