import Pedido from "../models/Pedido.js";
import Entrega from "../models/Entrega.js";
import Avaliacao from "../models/Avaliacao.js";

Pedido.hasOne(Entrega, { foreignKey: 'pedido_id', as: 'entrega' });
Pedido.hasOne(Avaliacao, { foreignKey: 'pedidoId', as: 'avaliacao' });

const PedidoController = {
    create : async (req, res) =>{
        try{
            const pedido = await Pedido.create(req.body);
            res.status(201).json(pedido);
        }catch(error){
            res.status(500).json({ error: error.message });
        }
    },

    findAll : async (req,res) =>{
        try{
            const pedidos = await Pedido.findAll({
                include: ['entrega', 'avaliacao']
            });
            if (pedidos.length === 0){
                throw new Error("Não há pedidos");
            }
            res.status(200).json(pedidos);  
        }
        catch(error){
            res.status(500).json({ error: error.message });
        }
    }

};

export default PedidoController;