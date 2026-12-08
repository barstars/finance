from flask import Blueprint, send_from_directory, request

import json as js
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


bp = Blueprint("finance", __name__)

@bp.route("/")
def index():
	return send_from_directory(os.path.join(BASE_DIR,"finance"), "index.html")

@bp.route("/api/<string:api>/")
def getCategoryes(api):
	json_path = os.path.join(BASE_DIR, "finance", "json.json")
	with open(json_path,"r") as f:
		json = js.load(f)
	return json

@bp.route("/<string:file_name>")
def get_static_files(file_name):
	return send_from_directory(os.path.join(BASE_DIR,"finance"), file_name)

if __name__ == '__main__':
	from flask import Flask
	app = Flask(__name__)

	app.register_blueprint(bp)

	app.run(debug=True)