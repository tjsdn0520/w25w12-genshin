import { Link } from 'react-router-dom'
import SongCard from '../components/CharacterCard.jsx'

export default function CharacterList({ characters }) {
  return (
    <>
      {characters.map(character => (
        <SongCard key={character.id} character={character} />
      ))}
    </>
  )
}