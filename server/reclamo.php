<?php
// Registra una hoja del Libro de Reclamaciones y envía copia al consumidor y al proveedor.
// Se publica en /api/reclamo.php solo cuando src/legal.json está completo (scripts/prerender.mjs).
declare(strict_types=1);
date_default_timezone_set('America/Lima');
umask(0077);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function responder(int $codigo, array $cuerpo): never {
    http_response_code($codigo);
    echo json_encode($cuerpo, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(405, ['error' => 'metodo']);
if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) responder(415, ['error' => 'formato']);
$proveedor = json_decode((string) @file_get_contents(__DIR__ . '/proveedor.json'), true);
if (empty($proveedor['correoReclamos'])) responder(503, ['error' => 'configuracion']);

$entrada = json_decode((string) file_get_contents('php://input', false, null, 0, 40000), true);
if (!is_array($entrada)) responder(400, ['error' => 'datos']);
if (!empty($entrada['web'])) responder(400, ['error' => 'datos']);

// campo => [etiqueta, obligatorio, largo máximo]
$campos = [
    'tipo' => ['Tipo', true, 10], 'nombre' => ['Nombre', true, 150], 'documento' => ['Documento', true, 20],
    'domicilio' => ['Domicilio', true, 200], 'telefono' => ['Teléfono', true, 20], 'correo' => ['Correo', true, 150],
    'apoderado' => ['Madre, padre o apoderado', false, 150], 'bien' => ['Bien contratado', true, 10],
    'monto' => ['Monto reclamado (S/)', false, 12], 'descripcion' => ['Descripción', true, 500],
    'detalle' => ['Detalle', true, 3000], 'pedido' => ['Pedido', true, 1500],
];
$hoja = [];
foreach ($campos as $clave => [$etiqueta, $obligatorio, $largo]) {
    $valor = is_string($entrada[$clave] ?? null) ? trim($entrada[$clave]) : '';
    if (!preg_match('//u', $valor) || ($obligatorio && $valor === '') || preg_match_all('/./us', $valor) > $largo) responder(422, ['error' => $clave]);
    $hoja[$clave] = $valor;
}
if (!in_array($hoja['tipo'], ['Reclamo', 'Queja'], true)) responder(422, ['error' => 'tipo']);
if (!in_array($hoja['bien'], ['Producto', 'Servicio'], true)) responder(422, ['error' => 'bien']);
if (!filter_var($hoja['correo'], FILTER_VALIDATE_EMAIL)) responder(422, ['error' => 'correo']);

// Fuera de la carpeta pública: así una nueva publicación no borra los registros ni nadie los descarga.
$carpeta = getenv('LIBRO_DIR') ?: dirname((string) $_SERVER['DOCUMENT_ROOT']) . '/libro-reclamaciones';
if (!is_dir($carpeta) && !@mkdir($carpeta, 0700, true)) responder(500, ['error' => 'registro']);
$archivo = @fopen("$carpeta/registro.jsonl", 'c+');
if (!$archivo || !flock($archivo, LOCK_EX)) responder(500, ['error' => 'registro']);
$correlativo = 1;
while (($linea = fgets($archivo)) !== false) if (trim($linea) !== '') $correlativo++;
$numero = sprintf('%06d-%s', $correlativo, date('Y'));
$fecha = date('d/m/Y H:i');
$registro = json_encode(['numero' => $numero, 'fecha' => $fecha] + $hoja, JSON_UNESCAPED_UNICODE) . "\n";
fseek($archivo, 0, SEEK_END);
$guardado = fwrite($archivo, $registro) === strlen($registro) && fflush($archivo);
flock($archivo, LOCK_UN);
fclose($archivo);
if (!$guardado) responder(500, ['error' => 'registro']);

$texto = "HOJA DE RECLAMACIÓN N.º $numero\nFecha: $fecha\n\nProveedor: {$proveedor['razonSocial']}\nRUC: {$proveedor['ruc']}\nDomicilio: {$proveedor['domicilio']}\n\n";
foreach ($campos as $clave => [$etiqueta]) if ($hoja[$clave] !== '') $texto .= "$etiqueta: {$hoja[$clave]}\n";
$texto .= "\nLa formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el Indecopi.\n"
    . "El proveedor debe dar respuesta al reclamo o queja en un plazo no mayor a quince (15) días hábiles, el cual es improrrogable.\n";
$asunto = '=?UTF-8?B?' . base64_encode("Hoja de reclamación N.º $numero") . '?=';
$enviar = fn(string $para, string $responderA): bool => @mail($para, $asunto, chunk_split(base64_encode($texto)), [
    'From' => $proveedor['correoReclamos'], 'Reply-To' => $responderA, 'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=utf-8', 'Content-Transfer-Encoding' => 'base64',
]);
$copia = $enviar($hoja['correo'], $proveedor['correoReclamos']);
if (!$enviar($proveedor['correoReclamos'], $hoja['correo'])) error_log("Libro de Reclamaciones: no salió el aviso interno de la hoja $numero");
responder(201, ['numero' => $numero, 'fecha' => $fecha, 'copiaEnviada' => $copia]);
