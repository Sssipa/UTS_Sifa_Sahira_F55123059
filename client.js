import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import readline from "node:readline/promises";

const packageDef = protoLoader.loadSync("geometry.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;
const client = new grpcObject.Calculator("localhost:50051", grpc.credentials.createInsecure());

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

async function main() {
    console.log("\n=== MENU ===");
    console.log("1. Persegi");
    console.log("2. Persegi Panjang");
    console.log("3. Segitiga");
    console.log("4. Lingkaran");

    const option = await rl.question("Pilih method (1-4): ");

    switch (option) {
        case "1": {
            const a = parseInt(await rl.question("Masukkan nilai a: "));
            client.Persegi({ a }, (err, res) => {
                if (err) console.error(err);
                else console.log(`Luas Persegi: ${res.result}`);
                rl.close();
            });
            break;
        }

        case "2": {
            const a = parseInt(await rl.question("Masukkan nilai a: "));
            const b = parseInt(await rl.question("Masukkan nilai b: "));
            client.PersegiPanjang({ a, b }, (err, res) => {
                if (err) console.error(err);
                else console.log(`Luas Persegi Panjang: ${res.result}`);
                rl.close();
            });
            break;
        }

        case "3": {
            const a = parseInt(await rl.question("Masukkan nilai a: "));
            const b = parseInt(await rl.question("Masukkan nilai b: "));
            client.Segitiga({ a, b, c: 0.5 }, (err, res) => {
                if (err) console.error(err);
                else console.log(`Luas Segitiga: ${res.result}`);
                rl.close();
            });
            break;
        }

        case "4": {
            const a = parseInt(await rl.question("Masukkan nilai a: "));
            client.Lingkaran({ a, b }, (err, res) => {
                if (err) console.error(err);
                else console.log(`Luas Lingkaran: ${res.result}`);
                rl.close();
            });
            break;
        }

        default:
            console.log("Pilihan tidak valid");
            rl.close();
            break;
    }
}

main();
