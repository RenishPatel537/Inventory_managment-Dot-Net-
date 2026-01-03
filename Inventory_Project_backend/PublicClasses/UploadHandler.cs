namespace Inventory_Project.PublicClasses
{
    public class UploadHandler
    {
        public String Upload(IFormFile file)
        {
            //extension
            List<String> validExtension = new List<String>() { ".jpg",".png",".gif",".jpeg"};
            String extension = Path.GetExtension(file.FileName);
            if (!validExtension.Contains(extension)) {
                return $"Extension is not valid ({string.Join(",",validExtension)})";
            }

            //fileSize
            long size = file.Length;
            if (size > (5*1000*1000)) {
                return "Maximum Size can be 5Mb";
            }


            //name changing
            string fileName = Guid.NewGuid().ToString() + file.FileName;
            string path = Path.Combine(Directory.GetCurrentDirectory(),"Uploads");
            FileStream stream = new FileStream(Path.Combine(path,fileName),FileMode.Create);
            file.CopyTo(stream);
            stream.Dispose();
            stream.Close();

            return fileName;
        }


    }
}
