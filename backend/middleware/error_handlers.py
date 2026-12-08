def register_error_handlers(app):

    @app.errorhandler(404)
    def not_found(e):
        return {
            "success": False,
            "error": "Not found"
        }, 404

    @app.errorhandler(500)
    def server_error(e):
        return {
            "success": False,
            "error": "Internal server error"
        }, 500