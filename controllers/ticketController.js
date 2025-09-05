     const { readTickets, writeTickets } = require('../models/ticketModel')
    function getAllTickets(req, res) {
    const tickets = readTickets()
    res.json(tickets)
}
      function getTicketById(req, res) {
     const id = parseInt(req.params.id);
      const tickets = readTickets();
    const ticket = tickets.find(t => t.id === id);
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });
      res.json(ticket)
}
function createTicket(req, res) {
     const { title, description, priority, user } = req.body
      const tickets = readTickets()
    const newTicket = {
        id: Date.now(),
        title,
             description,
          priority,
        user,
        status: "pending"
    };
    tickets.push(newTicket);
      writeTickets(tickets);
    res.status(201).json(newTicket);
}
function updateTicket(req, res) {
    const id = parseInt(req.params.id);
      const { title, description, priority } = req.body;
         const tickets = readTickets()
    const index = tickets.findIndex(t => t.id === id)

    if (index === -1) return res.status(404).json({ error: "Ticket not found" })
      if (title) tickets[index].title = title;
    if (description) tickets[index].description = description;
      if (priority) tickets[index].priority = priority;

    writeTickets(tickets);
    res.json(tickets[index]);
}
function deleteTicket(req, res) {
    const id = parseInt(req.params.id);
    const tickets = readTickets();
    const filtered = tickets.filter(t => t.id !== id);

    if (filtered.length === tickets.length)
        return res.status(404).json({ error: "Ticket not found" })
    writeTickets(filtered)
    res.json({ message: "Ticket deleted" })
}
function resolveTicket(req, res) {
    const id = parseInt(req.params.id)
      const tickets = readTickets()
        const index = tickets.findIndex(t => t.id === id)

    if (index === -1) return res.status(404).json({ error: "Ticket not found" })
      tickets[index].status = "resolved";
        writeTickets(tickets);
    res.json({ message: "Ticket resolved", ticket: tickets[index] })
}
module.exports = {
    getAllTickets,
getTicketById,
createTicket,
      updateTicket,
      deleteTicket,
    resolveTicket
}