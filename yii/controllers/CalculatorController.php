<?php

namespace app\controllers;

use yii\rest\ActiveController;
use yii\web\Response;

class CalculationController extends ActiveController
{
    public $modelClass = 'app\models\Calculation'; 

    public function actions()
    {
        $actions = parent::actions();
        // Solo permitimos la acción 'create' (POST)
        unset($actions['index'], $actions['view'], $actions['update'], $actions['delete']);
        return $actions;
    }

    public function actionCreate()
    {
        \Yii::$app->response->format = Response::FORMAT_JSON;

        $request = \Yii::$app->request;
        $data = $request->getBodyParam('calculations'); // Coincide con rootProperty: 'calculations'

        if (empty($data)) {
            \Yii::$app->response->statusCode = 400;
            return ['success' => false, 'message' => 'No se encontraron datos para guardar.'];
        }

        $savedCount = 0;
        $errors = [];
        $modelClassName = $this->modelClass; 

        foreach ($data as $item) {
            /** @var \app\models\Calculation $model */ 
            $model = new $modelClassName(); 
            
            $model->expression = $item['expression'] ?? null;
            $model->result = $item['result'] ?? null;
            
            // Asume que Ext JS envía el campo como 'date' (estándar para new Date())
            $dateValue = $item['date'] ?? null;
            $timestampSeconds = null;
            
            if (is_numeric($dateValue)) {
                // Es numérico (milisegundos), convierte a segundos
                $timestampSeconds = round($dateValue / 1000);
            } elseif (is_string($dateValue)) {
                // Es cadena ISO o formato legible
                $timestampSeconds = strtotime($dateValue);
            }
            
            if ($timestampSeconds) {
                // Guarda en el campo 'timestamp' del modelo en formato SQL DATETIME
                $model->timestamp = date('Y-m-d H:i:s', $timestampSeconds);
            }

            if ($model->save()) {
                $savedCount++;
            } else {
                $errors[] = $model->getErrors();
            }
        }

        if ($savedCount > 0) {
            \Yii::$app->response->statusCode = 200;
            return ['success' => true, 'saved_records' => $savedCount];
        } else {
            \Yii::$app->response->statusCode = 500;
            return ['success' => false, 'errors' => $errors, 'message' => 'Fallo al guardar todos los registros.'];
        }
    }
}
