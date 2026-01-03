export default function CategoryFormModal({
  title,
  category,
  setCategory,
  onSubmit,
  onClose
}) {

  let cd = category.createdDate;
  let md = category.modifiedDate;
  if(cd && md){
    cd = cd.split("T")[0];
    md = md.split("T")[0];
  }
  // console.log(cd,md)

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
      <div className="bg-gradient-to-br from-[#4d4dff]/30 to-[#c299ff]/30 backdrop-blur-lg p-6 rounded-xl shadow-xl w-96 text-white">
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block mb-1 text-sm">Category Name</label>
            <input
              type="text"
              placeholder="Enter category name"
              value={category.categoryName}
              onChange={(e) => setCategory({...category,categoryName:e.target.value})}
              className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:outline-none"
            />
          </div>

          {/* 🟢 Read-only created date */}
          <div className="mb-4">
            <label className="block mb-1 text-sm">Created Date</label>
            <input
              type="date"
              value={cd}
              onChange={(e) => setCategory({...category,createdDate:e.target.value})}
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 text-gray-400"
            />
          </div>

          {/* 🟢 Read-only modified date */}
          <div className="mb-4">
            <label className="block mb-1 text-sm">Modified Date</label>
            <input
              type="date"
              value={md}
              onChange={(e) => setCategory({...category,modifiedDate:e.target.value})}
              className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 text-gray-400"
            />
          </div>

          <div className="flex justify-end space-x-2">
            <button
              type="button"
              className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-700"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-700 font-semibold"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
