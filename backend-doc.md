
# DOKUMENTASI API GIZI CERDAS

- Dokumentasi API buat Gizi Cerdas v1.


## *NOTE

- JWT TOKEN DIDAPATKAN DARI ENNDPOINT LOGIN
- SEMUA ENDPOINT REQURED JWT TOKEN **KECUALI METHOD POST**


## API Reference

#### Base API URL

```http
https://https://gizi-cerdas-api.vercel.app
```


#### GET all puskesmas

```http
  GET /api/puskesmas
```

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### GET puskesmas by ID

```http
  GET /api/puskesmas/${puskesmas_id}
```

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `puskesmas_id`      | `string` | **Required**. |

#### POST puskesmas

```http
  POST /api/puskesmas
```

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `name`      | `string` | **Required**. |
| `address`      | `string` | **Required**. |
| `village`      | `string` | **Required**. |
| `province`      | `string` | **Required**. |
| `city`      | `string` | **Required**. |
| `district`      | `string` | **Required**. |
| `phone_number`      | `string` | **Required**. |

#### PUT puskesmas

```http
  PUT /api/puskesmas/${puskesmas_id}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `puskesmas_id`      | `string` | **Required**. |

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `name`      | `string` | **Optional**. |
| `address`      | `string` | **Optional**. |
| `city`      | `string` | **Optional**. |
| `district`      | `string` | **Optional**. |
| `phone_number`      | `string` | **Optional**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |


#### DELETE puskesmas

```http
  DELETE /api/puskesmas/${puskesmas_id}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `puskesmas_id`      | `string` | **Required**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |


#### GET all pegawai

```http
  GET /api/pegawai
```

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### GET pegawai by ID

```http
  GET /api/pegawai/${employee_id}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `employee_id`      | `string` | **Required**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### POST pegawai

```http
  POST /api/pegawai
```

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `puskesmas_id`      | `string` | **Required**. |
| `email`      | `string` | **Required**. |
| `full_name`      | `string` | **Required**. |
| `password`      | `string` | **Required**. |
| `role`      | `ENUM("ADMIN", "DOKTER", "KEPALA_PUSKESMAS", "STAFF", "PERAWAT")` | **Required**. |

#### PUT pegawai

```http
  PUT /api/pegawai/${employee_id}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `employee_id`      | `string` | **Required**. |

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `puskesmas_id`      | `string` | **Optional**. |
| `email`      | `string` | **Optional**. |
| `full_name`      | `number` | **Optional**. |
| `password`      | `number` | **Optional**. |
| `role`      | `ENUM("ADMIN", "DOKTER", "KEPALA_PUSKESMAS", "STAFF", "PERAWAT")` | **Optional**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### DELETE pegawai

```http
  DELETE /api/pegawai/${employee_id}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `employee_id`      | `string` | **Required**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### GET all parents

```http
  GET /api/parents
```

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### GET parents by ID

```http
  GET /api/parents/${nik_parents}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_parents`      | `string` | **Required**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### POST parents

```http
  POST /api/parents
```

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_parents`      | `string` | **Required**. |
| `puskesmas_id`      | `string` | **Required**. |
| `full_name`      | `number` | **Required**. |
| `email`      | `number` | **Required**. |
| `province`      | `number` | **Required**. |
| `city`      | `number` | **Required**. |
| `district`      | `number` | **Required**. |
| `village`      | `number` | **Required**. |
| `username`      | `number` | **Required**. |
| `password`      | `number` | **Required**. |

#### PUT parents

```http
  PUT /api/parents/${nik_parents}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_parents`      | `string` | **Required**. |

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_parents`      | `string` | **Optional**. |
| `puskesmas_id`      | `string` | **Optional**. |
| `full_name`      | `number` | **Optional**. |
| `email`      | `number` | **Optional**. |
| `username`      | `number` | **Optional**. |
| `password`      | `number` | **Optional**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### DELETE parents

```http
  DELETE /api/parents/${nik_parents}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_parents`      | `string` | **Required**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### POST Login parents

```http
  POST /api/login/parents
```

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `email`      | `string` | **Required**. |
| `password`      | `string` | **Required**. |

#### POST Login pegawai

```http
  POST /api/login/pegawai
```

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `email`      | `string` | **Required**. |
| `password`      | `string` | **Required**. |

#### GET all children

```http
  GET /api/children
```

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### GET children by ID

```http
  GET /api/children/${nik_anak}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_anak`      | `string` | **Required**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### POST children

```http
  POST /api/children
```

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_anak`      | `string` | **Required**. |
| `nik_parents`      | `string` | **Required**. |
| `name`      | `string` | **Required**. |
| `gender`      | `ENUM("Laki_laki", "Perempuan")` | **Required**. |
| `date_of_birth`      | `DATE` | **Required**. |

#### PUT children

```http
  PUT /api/children/${nik_anak}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_anak`      | `string` | **Required**. |

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_anak`      | `string` | **Optional**. |
| `nik_parents`      | `string` | **Optional**. |
| `name`      | `string` | **Optional**. |
| `gender`      | `ENUM("Laki_laki", "Perempuan")` | **Optional**. |
| `date_of_birth`      | `DATE` | **Optional**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### DELETE children

```http
  DELETE /api/children/${nik_anak}
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_anak`      | `string` | **Required**. |

| Authorization | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `JWT Token`      | `Bearer` | **Required**. |

#### POST Growth Records

```http
  POST /api/growth
```

| Body | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `nik_anak`      | `string` | **Required**. |
| `record_date`      | `DATE` | **Required**. |
| `weight`      | `number` | **Required**. |
| `height`      | `number` | **Required**. |
