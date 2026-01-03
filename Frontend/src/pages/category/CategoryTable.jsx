import { useState, useEffect, use } from "react";
import { useNavigate } from "react-router";
import { useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import toast, { Toaster } from 'react-hot-toast';
import axios from "axios";
import CategoryFormModal from './CategoryFormModal';
import api from "../../api"


export default function CategoryTable() {

  const [categoriesa, setCategories] = useState([]);
  const [show, setShow] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategory, setNewCategory] = useState({
    categoryName: "",
    createdDate: "",
    modifiedDate: ""
  });
  const [createdDate, setCreatedDate] = useState('');
  const [modifiedDate, setModifiedDate] = useState('');
  const [editId, setEditId] = useState();
  const [modalTitle, setModalTitle] = useState('Add Category');

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.successMessage) {
      toast.success(location.state.successMessage);
    }
  }, [location.state]);

  const getCategory = async () => {
    try {
      // const res = await axios.get("https://localhost:7272/api/Category", {
      //   headers: {
      //     Authorization: `Bearer ${localStorage.getItem("token")}`
      //   }
      // });
      const res = await api.get("Category")
      // if((await res).status==401){

      // }
      setCategories(res.data);
    } catch (err) {
      console.error('Fetch failed', err);
    }
  };
  console.log(categoriesa)

  useEffect(() => {
    getCategory();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete the product.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      try {
        // const res = await axios.delete(`https://localhost:7272/api/Product/${id}`, {
        //   headers: {
        //     Authorization: `Bearer ${localStorage.getItem("token")}`
        //   }
        // });
        const res = await api.delete(`Category/${id}`)
        if (res.data.msg) {
          toast.error(res.data.msg);
          return;
        }
        setCategories((prev) => prev.filter(p => p.id !== id));
        toast.success('Product deleted!');
      } catch (err) {
        toast.error('Delete failed!');
        console.error(err);
      }
    }
  };

  // useEffect(() => { console.log(newCategory) }, [newCategory])

  const handleEdit = async (id) => {
    const categoryToEdit = categoriesa.find(cat => cat.id === id);
    console.log(categoryToEdit)

    if (categoryToEdit) {
      setNewCategory(categoryToEdit)
      // setNewCategoryName(categoryToEdit.categoryName);
      setEditId(categoryToEdit.id);
      // setCreatedDate(categoryToEdit.createdDate);
      // setModifiedDate(categoryToEdit.modifiedDate);
      setModalTitle('Edit Category');
      setShow(true);
    }
  };

  const handleAdd = () => {
    setNewCategory({
      categoryName: "",
      createdDate: "",
      modifiedDate: ""
    });
    // setNewCategoryName('');
    setModalTitle('Add Category');
    setShow(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newCategory.categoryName.trim()) {
      toast.error('Category name is required');
      return;
    }

    if (modalTitle === 'Add Category') {
      try {
        // const res = await axios.post(`https://localhost:7272/api/Category`, {
        //   categoryName: newCategory.categoryName
        // }, {
        //   headers: {
        //     Authorization: `Bearer ${localStorage.getItem("token")}`
        //   }
        // });

        const res = await api.post(`/Category`, {
          categoryName: newCategory.categoryName
        })

        if (res && res.data) {
          setCategories(prev => [...prev, res.data]);
          toast.success('Category added!');
          setShow(false);
        }
      } catch (err) {
        console.error('Add failed', err);
        toast.error('Failed to add category');
      }
    } else if (modalTitle === 'Edit Category') {
      // 🟢 For editing, implement PUT or PATCH
      // For example:
      try {
        console.log(editId)
        // const res = await axios.put(`https://localhost:7272/api/Category/${editId}`, {
        //   categoryName: newCategory.categoryName,
        //   createdDate: newCategory.createdDate,
        //   modifiedDate: newCategory.modifiedDate
        // });

        const res = await api.put(`Category/${editId}`, {
          categoryName: newCategory.categoryName,
          createdDate: newCategory.createdDate,
          modifiedDate: newCategory.modifiedDate
        })

        if (res.status === 204) {
          // Refresh or update state
          getCategory();
          toast.success('Category updated!');
          setShow(false);
        }
      } catch (err) {
        console.error('Edit failed', err);
        toast.error('Failed to update category');
      }
    }
  };

  return (
    <div className="p-6">
      <Toaster toastOptions={{ duration: 2000, }} />
      <div className='flex items-center justify-between mb-4'>
        <h2 className="text-2xl font-bold mb-4 text-white">Category List</h2>
        <button
          className='px-4 py-2 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium'
          onClick={handleAdd}
        >
          Add Category
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-lg">
        <table className="min-w-full text-left text-sm text-gray-300 bg-gradient-to-r from-[#4d4dff]/20 to-[#c299ff]/20 backdrop-blur-lg">
          <thead className="uppercase text-xs text-gray-400 border-b border-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3">ID</th>
              <th scope="col" className="px-6 py-3">Category Name</th>
              <th scope="col" className="px-6 py-3">Created</th>
              <th scope="col" className="px-6 py-3">Modified</th>
              <th scope="col" className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {categoriesa.map((category) => (
              <tr key={category.id} className="border-b border-gray-700 hover:bg-gradient-to-r hover:from-purple-800/30 hover:to-purple-600/20">
                <td className="px-6 py-4">{category.id}</td>
                <td className="px-6 py-4">{category.categoryName}</td>
                <td className="px-6 py-4">{new Date(category.createdDate).toLocaleDateString()}</td>
                <td className="px-6 py-4">{new Date(category.modifiedDate).toLocaleDateString()}</td>
                <td className="px-6 py-4 flex space-x-2">
                  <button
                    className="px-3 py-1 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-xs"
                    onClick={() => handleEdit(category.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs"
                    onClick={() => handleDelete(category.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reusable Form Modal */}
      {show && (
        <CategoryFormModal
          title={modalTitle}
          category={newCategory}
          setCategory={setNewCategory}
          onSubmit={handleSubmit}
          onClose={() => {
            setShow(false)
          }}

        > <Toaster toastOptions={{ duration: 2000, }} /> </CategoryFormModal>
      )}
    </div>
  );
}
