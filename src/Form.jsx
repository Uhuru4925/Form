function MyFormFunction(){
  return(
 <div className="form-container">
      <h1 className="myh1form">Log in form</h1>
    <label className="mylabel1">Name</label>
    <input type="text" className="myinput1"/>
    <label className="mylabel2">Email</label>
    <input type="email" className="myinput2"/>
     <select className="myselect1">
       <option className="myoption1">Mzuzu university </option>
       <option className="myoption2">UNIMA</option>
       <option className="myoption3">LUARNAR</option>
     </select>
    
       <div className="mybuttondiv">
     <button className="myformbutton1">Sign in</button>
     <button className="myformbutton2">Log out</button>
      </div>
   </div>
    );
  }

 export default MyFormFunction