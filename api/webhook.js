let counter = 1;

export default function handler(req, res) {

    const value = String(counter).padStart(4, "0");

    const data = {
        value: value,
        timestamp: new Date().toISOString()
    };

    counter++;

    if (counter > 9999) {
        counter = 1;
    }

    res.status(200).json(data);
}