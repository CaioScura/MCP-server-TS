import { McpServer } from "@modelcontextprotocol/server"
import { createMcpExpressApp } from "@modelcontextprotocol/express";
import { NodeStreamableHTTPServerTransport } from "@modelcontextprotocol/node"

const server = new McpServer({ name: 'hermex-server', version: '1.0.0' })

//receber as chamadas da internet
const app = createMcpExpressApp();

//rota
app.post('/mcp', async (req:Request, res:Response) => {
    //colocando camada de transporte(tradução)
    const transport = new NodeStreamableHTTPServerTransport({sessionIdGenerator: undefined });
    await server.connect(transport);

    //responder a requisição
    await transport.handleRequest(req, res, req.body);

});


server.registerTool("get-carros-disponiveis", 
    {
        description: "Retorna os carros disponíveis para aluguel",
    },
    () => {
        return{
            content: [
                {type: "text", text:"Carro 1"},
                {type: "text", text:"Carro 2"},
                {type: "text", text:"Carro 3"}
            ]
        }
    }
)

app.listen(3000, ()=>{
    console.log("Servidor no ar!")
})