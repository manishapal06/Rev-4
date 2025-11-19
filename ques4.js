// Class only for creating tasks
class TaskCreator {
    createTask(name) {
        console.log(`Creating task: ${name}`);
    }
}

// Class only for sending emails
class EmailSender {
    sendEmail(to) {
        console.log(`Sending email to ${to}`);
    }
}

// Usage
const taskCreator = new TaskCreator();
taskCreator.createTask("Clean Database");

const emailSender = new EmailSender();
emailSender.sendEmail("admin@example.com");
