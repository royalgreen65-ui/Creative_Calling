export function Card({ imageUrl, title, description }) {
  return (
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
      <img class="w-full h-48 object-cover" src={imageUrl} alt={title} />
      <div class="p-6">
        <h3 class="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p class="text-gray-600">{description}</p>
      </div>
    </div>
  );
}