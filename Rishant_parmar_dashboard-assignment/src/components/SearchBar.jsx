import React from 'react'

export default function SearchBar({ value, onChange }){
  return (
    <input
      className="input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search widgets (name or text)"
      style={{minWidth: 260}}
    />
  )
}
