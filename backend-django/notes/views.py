from rest_framework.decorators import api_view
from rest_framework.response import Response

notes_data = []

@api_view(['GET', 'POST'])
def notes_view(request):
    if request.method == 'GET':
        return Response(notes_data)

    if request.method == 'POST':
        notes_data.append(request.data['note'])
        return Response(status=201)

@api_view(['DELETE'])
def delete_note(request, index):
    if 0 <= index < len(notes_data):
        notes_data.pop(index)
    return Response(status=204)
