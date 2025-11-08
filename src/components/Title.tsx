export default function Title() {
  return (
    <div className="flex flex-col items-center space-y-3">
      <img
        src="/avatar.png"
        alt="Avatar"
        className="w-24 h-24 rounded-full object-cover"
      />
      <h1 className="text-2xl font-bold">Jonathan Casagrande</h1>
      <p className="text-gray-600">Programador</p>
    </div>
  );
}
