import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [data, setdata] = useState("");

  const hesapla = () => {
    document.getElementById("hesap").value = eval(document.getElementById("hesap").value)
  }

  const yazdir1 = (event) => {
    document.getElementById("hesap").value += "1";
  }
  const yazdir2 = (event) => {
    document.getElementById("hesap").value += "2";
  }
  const yazdir3 = (event) => {
    document.getElementById("hesap").value += "3";
  }
  const yazdir4 = (event) => {
    document.getElementById("hesap").value += "4";
  }
  const yazdir5 = (event) => {
    document.getElementById("hesap").value += "5";
  }
  const yazdir6 = (event) => {
    document.getElementById("hesap").value += "6";
  }
  const yazdir7 = (event) => {
    document.getElementById("hesap").value += "7";
  }
  const yazdir8 = (event) => {
    document.getElementById("hesap").value += "8";
  }
  const yazdir9 = (event) => {
    document.getElementById("hesap").value += "9";
  }
  const yazdir0 = (event) => {
    document.getElementById("hesap").value += "0";
  }
  const yazdirtop = (event) => {
    document.getElementById("hesap").value += "+";
  }
  const yazdircik = (event) => {
    document.getElementById("hesap").value += "-";
  }
  const yazdircarp = (event) => {
    document.getElementById("hesap").value += "*";
  }
  const yazdirbol = (event) => {
    document.getElementById("hesap").value += "/";
  }


  const temizle = () => {
    document.getElementById("hesap").value = "";
  }

  return (
    <>
      <div className='hesapmakinesi'>
        <input className="ekran" type="text" id='hesap' value={data} placeholder='0' readOnly />
        <input type="button" value="1" className='ilksatir' onClick={yazdir1} />
        <input type="button" value="2" className='ilksatir' onClick={yazdir2} />
        <input type="button" value="3" className='ilksatir' onClick={yazdir3} />
        <input type="button" value="/" className='sonsutun' onClick={yazdirbol} />
        <input type="button" value="4" className='kalansatir' onClick={yazdir4} />
        <input type="button" value="5" className='kalansatir' onClick={yazdir5} />
        <input type="button" value="6" className='kalansatir' onClick={yazdir6} />
        <input type="button" value="*" className='sonsutun' onClick={yazdircarp} />
        <input type="button" value="7" className='kalansatir' onClick={yazdir7} />
        <input type="button" value="8" className='kalansatir' onClick={yazdir8} />
        <input type="button" value="9" className='kalansatir' onClick={yazdir9} />
        <input type="button" value="-" className='sonsutun' onClick={yazdircik} />
        <input type="button" value="clear" className='kalansatir' onClick={temizle} />
        <input type="button" value="0" className='kalansatir' onClick={yazdir0} />
        <input type="button" value="=" className='kalansatir' onClick={hesapla} />
        <input type="button" value="+" className='sonsutun' onClick={yazdirtop} />
      </div>
    </>
  )
}

export default App
