import {useState} from 'react'
import PropTypes from 'prop-types'

export default function RecoveryReference({value,label,compact=false,icon=false}){
  const [feedback,setFeedback]=useState('')
  const [expanded,setExpanded]=useState(false)
  async function copy(){
    try{
      await navigator.clipboard.writeText(value)
      setFeedback('Copied')
    }catch{
      setExpanded(true)
      setFeedback('Select the full value to copy it')
    }
  }
  const display=compact&&!expanded?value.slice(0,8)+'…'+value.slice(-6):value
  return <div className="reference">
    <code className={/^0x[0-9a-f]{40}$/i.test(value)?'address-value':undefined} title={compact?value:undefined}>{display}</code>
    <div className="reference-action">
      <button type="button" className="text-button" aria-label={'Copy '+label} onClick={copy}>{icon ?
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg> : 'Copy'}</button>
      <span role="status">{feedback}</span>
    </div>
  </div>
}
RecoveryReference.propTypes={value:PropTypes.string.isRequired,label:PropTypes.string.isRequired,compact:PropTypes.bool,icon:PropTypes.bool}
