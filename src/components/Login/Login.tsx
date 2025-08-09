import { useState, type FC } from "react";

const Login: FC = () => {
  const [msg, setMsg] = useState('');
  const submit = async (formData: FormData) => {
    const options = {
      method: 'POST',
      body: JSON.stringify({email: formData.get('email'), password: formData.get('password')}),
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const res = await fetch('http://localhost:5000/api/login/', options);
    
    if(res.status != 200) {
      setMsg('user not found or password is wrong');
    } else {
      setMsg('logged in successfuly')
    }
  }
  return (
    <>
    please, login.
    <div>
      <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}} action={submit}>
        <input type="text" name="email" placeholder="email"/>
        <input type='password' name="password" placeholder="password" />
        <button type='submit'>login</button>
        {msg? (<div>{msg}</div>): undefined}
      </form>
    </div>
    </>
  )
}

export default Login;