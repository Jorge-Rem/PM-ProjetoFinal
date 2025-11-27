const Aula = require('../models/Aula');

const aulaController = {
  create: async (req, res) => {
    try {
      console.log('Dados recebidos:', req.body);
      
      // Verificação de conflito de laboratório
      const conflitosLab = await Aula.find({
        semestre: req.body.semestre,
        laboratorioId: req.body.laboratorioId,
        diaSemana: req.body.diaSemana,
        blocos: { $in: req.body.blocos }
      });

      if (conflitosLab.length > 0) {
        return res.status(409).json({ msg: 'Conflito de Laboratório detectado para este horário' });
      }

      // Verificação de conflito de professor
      const conflitosProf = await Aula.find({
        semestre: req.body.semestre,
        professorId: req.body.professorId,
        diaSemana: req.body.diaSemana,
        blocos: { $in: req.body.blocos }
      });

      if (conflitosProf.length > 0) {
        return res.status(409).json({ msg: 'Conflito de Professor detectado para este horário' });
      }

      const aula = new Aula(req.body);
      await aula.save();
      console.log('Aula salva:', aula);
      res.status(201).json(aula);
    } catch (error) {
      console.error('Erro ao criar aula:', error);
      res.status(400).json({ error: error.message });
    }
  },

  getAll: async (req, res) => {
    try {
      const items = await Aula.find()
        .populate('disciplinaId')
        .populate('professorId')
        .populate('laboratorioId')
        .populate('blocos')
        .populate('cursoId');
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getById: async (req, res) => {
    try {
      const item = await Aula.findById(req.params.id);
      if (!item) return res.status(404).json({ error: 'Item não encontrado' });
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  update: async (req, res) => {
    try {
      const item = await Aula.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!item) return res.status(404).json({ error: 'Item não encontrado' });
      res.json(item);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  delete: async (req, res) => {
    try {
      const item = await Aula.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ error: 'Item não encontrado' });
      res.json({ message: 'Item deletado com sucesso' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = aulaController;