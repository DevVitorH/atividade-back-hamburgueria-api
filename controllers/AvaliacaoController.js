import Avaliacao from '../models/Avaliacao.js';
import Pedido from '../models/Pedido.js';

class AvaliacaoController {
    static async create(req, res) {
        try {
            const { nota, comentario, pedidoId } = req.body;

            if (nota < 1 || nota > 5) {
                return res.status(400).json({ error: 'A nota deve ser um valor inteiro entre 1 e 5.' });
            }
            const pedido = await Pedido.findByPk(pedidoId);
            if (!pedido) {
                return res.status(404).json({ error: 'Pedido não encontrado.' });
            }
            const avaliacao = await Avaliacao.create({ nota, comentario, pedidoId });
            return res.status(201).json(avaliacao);

        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
    static async findAll(req, res) {
        try {
            const avaliacoes = await Avaliacao.findAll();
            return res.status(200).json(avaliacoes);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
}
export default AvaliacaoController;