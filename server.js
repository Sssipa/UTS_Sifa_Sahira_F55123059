import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("geometry.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;

function persegi(call, callback) {
    const { a } = call.request;
    callback(null, { result: a * a });
}

function persegipanjang(call, callback) {
    const { a, b } = call.request;
    callback(null, { result: a * b });
}

function segitiga(call, callback) {
    const { a, b, c } = call.request;
    callback(null, { result: a * b * c });
}

function lingkaran(call, callback) {
    const { a } = call.request;
    callback(null, { result: a * b * b });
}


const server = new grpc.Server();
server.addService(grpcObject.Calculator.service, {
    Persegi: persegi,
    PersegiPanjang: persegipanjang,
    Segitga: segitiga,
    Lingkaran: lingkaran,
});

server.bindAsync(
    "0.0.0.0:50051",
    grpc.ServerCredentials.createInsecure(),
    () => {
        console.log("gRPC server running on port 50051");
    }
);


