import http, { IncomingMessage, ServerResponse } from "http";

const PORT: number = 3000;

type RequestHandler = (req: IncomingMessage, res: ServerResponse) => void;

const server : http.Server = http.createServer((req: IncomingMessage, res: ServerResponse): void => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
  
    res.end(`Greetings this is a server written in TypeScript with Node.js and This Server is running on PORT: ${PORT}.`);

})

server.listen(PORT, (): void => {
  console.log(`Server is running on PORT: ${PORT}.`)
})