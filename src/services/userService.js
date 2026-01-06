import API from "../api/axios"

export const getUsers = async () => {
    const res = await API.get('/users');

    return res.data;
}

export const changeUserRole = async (id, role) => {
    const res = await API.put(`/users/change-role/${id}`, { role });

    return res.data;
}

export const deleteUser = async (id) => {
    const res = await API.delete(`/users/delete-user/${id}`);

    return res.data;
}