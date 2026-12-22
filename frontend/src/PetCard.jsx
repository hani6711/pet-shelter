export default function PetCard({ pet, onAdopt, onEdit, onDelete }) {
  const adopted = pet.status === 'Adopted';

  return (
    <article className={adopted ? 'card adopted' : 'card'}>
      <header>
        <h3>{pet.name}</h3>
        <span className="badge">{pet.status}</span>
      </header>
      <p>Species: {pet.species}</p>
      <p>Age: {pet.age ?? 'Unknown'}</p>
      <p>Arrived: {pet.arrivalDate ?? 'Unknown'}</p>
      {pet.notes && <p className="notes">{pet.notes}</p>}
      <div className="actions">
        {!adopted && <button className="primary" onClick={() => onAdopt(pet)}>Adopt</button>}
        <button onClick={() => onEdit(pet)}>Edit</button>
        <button className="danger" onClick={() => onDelete(pet)}>Delete</button>
      </div>
    </article>
  );
}
