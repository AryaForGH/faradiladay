export default function FlowerCard({ flower, index, onClick }) {
  const kind = flower.name.toLowerCase().replace(' ', '-')
  const petals = flower.name === 'Lavender' ? 7 : flower.name === 'Cherry Blossom' ? 5 : flower.name === 'Tulip' ? 5 : flower.name === 'Sunflower' ? 14 : flower.name === 'Daisy' ? 12 : 10
  return (
    <button className={`flower-card flower-${kind}`} style={{ '--flower-index': index }} onClick={onClick} aria-label={`Read a message from the ${flower.name}`}>
      <span className="flower-plant">
        <span className="flower-head">
          {Array.from({ length: petals }, (_, petal) => <i className={`petal petal-${petal + 1}`} style={{ '--petal-angle': `${(petal * 360) / petals}deg` }} key={petal} />)}
          <i className="flower-center" />
        </span>
        <span className="flower-stem" />
        <span className="flower-leaf flower-leaf-left" />
        <span className="flower-leaf flower-leaf-right" />
      </span>
      <span className="flower-name">{flower.name}</span>
      <span className="flower-tap">tap to bloom</span>
    </button>
  )
}
