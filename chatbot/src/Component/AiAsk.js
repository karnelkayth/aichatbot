import React from 'react'
import '../Style/Chat.css'
import NorthRoundedIcon from '@mui/icons-material/NorthRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import GraphicEqRoundedIcon from '@mui/icons-material/GraphicEqRounded';
import AiResult from './AiResult';
import { useState } from 'react';
import axios from 'axios'

const AiAsk = () => {

  const [Prompt, SetPrompt] = useState()
  const [Loading, SetLoading] = useState(false)
  const [Icons, SetIcons] = useState(<NorthRoundedIcon sx={{ color: 'white' }} fontSize='extrasmall' />)
  const [Msg, SetMsg] = useState([])

  const asktoai = async () => {
    if (!Prompt || Loading) {
      return;
    }
    else {
      SetLoading(true); // ✅ Start loading
      SetMsg(prev => [...prev, { role: 'user', text: Prompt }]);
      SetIcons(<GraphicEqRoundedIcon sx={{ color: 'white' }} fontSize='small' />);
      try {
        const response = await axios.post('http://localhost:8000/chat', { Prompt });
        console.log(response.data)
        if (response?.data) {
          SetMsg(prev => [...prev, { role: 'assistant', text: response.data }]);
        }
      } catch (err) {
        console.error(err);
        SetMsg(prev => [...prev, { role: 'assistant', text: 'Something went wrong.' }]);
      } finally {
        SetIcons(<NorthRoundedIcon sx={{ color: 'white' }} fontSize='small' />);
        SetPrompt('');
        SetLoading(false); // ✅ End loading
      }
    }
  }


  return (
    <div className='top-aiask-sec'>
      <div className='main-result-sec'>
        <AiResult Message={Msg}/>
      </div>
      <div className='main-ask-que-sec'>
        <div className='main-sec'>
          <div className='input-sec'>
            <input type="text" name="prompt" id="ask" placeholder='Ask anything' value={Prompt} onChange={(e) => SetPrompt(e.target.value)} />
            <button id='send' onClick={asktoai}>{Icons}</button>
          </div>
          <div className='sel-file-sec'>
            <label for="sel-file"><AddRoundedIcon sx={{ color: 'grey' }} fontSize='small' /></label>
            <input type="file" name="file" id="sel-file" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AiAsk
