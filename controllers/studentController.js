const Student = require('../models/studentModel');

exports.getStudents = (req, res) => {
  Student.getAll((err, results) => {
    if (err) return res.status(500).json({ message: 'Gagal mengambil data' });
    res.json(results);
  });
};

exports.createStudent = (req, res) => {
  const { name, major } = req.body;
  Student.create({ name, major }, (err, result) => {
    if (err) return res.status(500).json({ message: 'Gagal menambah data' });
    res.status(201).json({ id: result.insertId, name, major });
  });
};

exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, major } = req.body;
  Student.update(id, { name, major }, (err, result) => {
    if (err) return res.status(500).json({ message: 'Gagal memperbarui data' });
    res.json({ message: 'Data berhasil diperbarui' });
  });
};

exports.deleteStudent = (req, res) => {
  const { id } = req.params;
  Student.delete(id, (err, result) => {
    if (err) return res.status(500).json({ message: 'Gagal menghapus data' });
    res.json({ message: 'Data berhasil dihapus' });
  });
};
