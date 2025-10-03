import { useCallback, useEffect, useState } from 'react';
import * as CategoryService from '../services/CategoryService';

export const useCategory = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCategories = useCallback (async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await CategoryService.fetchCategories();
            setCategories(data.data);
        } catch (error) {
            setError(error.message || "Failed to fetch categories");
        } finally {
            setLoading(false);
            setError(null);
        }

    }, []);

    const createCategory = async (categoryData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await CategoryService.storeCategory(categoryData);
            setCategories(prevCategories => [response.data, ...prevCategories]);
        } catch (error) {
            setError(error.message || "Failed to create category");
        } finally {
            setLoading(false);
            setError(null);
        }
    }

    const updateCategory = async (id, categoryData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await CategoryService.updateCategory(id, categoryData);
            setCategories(prevCategories => prevCategories.map(item => item.id === id ? response.data : item));
        } catch (error) {
            setError(error.message || "Failed to update category");
        } finally { 
            setLoading(false);
            setError(null);
        }
    }

    const deleteCategory = async (id) => {
        setLoading(true);
        setError(null);
        try {
            await CategoryService.deleteCategory(id);
            setCategories(prevCategories => prevCategories.filter(item => item.id !== id));
        } catch (error) {
            setError(error.message || "Failed to delete category");
        } finally {
            setLoading(false);
            setError(null);
        }
    }

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);
    return { categories, loading, error, fetchCategories, createCategory, updateCategory, deleteCategory
    } 
}